#!/usr/bin/env node
/**
 * migrate.js — Run Supabase SQL migrations without Docker.
 * Uses the Supabase Management API (no extra npm packages).
 *
 * Requires in .env.local:
 *   NEXT_PUBLIC_SUPABASE_URL   — already set
 *   SUPABASE_ACCESS_TOKEN      — get from https://supabase.com/dashboard/account/tokens
 */

const https  = require('https')
const fs     = require('fs')
const path   = require('path')

// ── Load .env.local ────────────────────────────────────────────────────────
function loadEnv () {
  const file = path.resolve(__dirname, '..', '.env.local')
  if (!fs.existsSync(file)) return
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    const eq = line.indexOf('=')
    if (eq === -1 || line.trimStart().startsWith('#')) continue
    const key = line.slice(0, eq).trim()
    const val = line.slice(eq + 1).trim()
    if (key && !(key in process.env)) process.env[key] = val
  }
}
loadEnv()

// ── Config ─────────────────────────────────────────────────────────────────
const SUPABASE_URL    = process.env.NEXT_PUBLIC_SUPABASE_URL
const ACCESS_TOKEN    = process.env.SUPABASE_ACCESS_TOKEN
const MIGRATIONS_DIR  = path.resolve(__dirname, '..', 'supabase', 'migrations')

if (!SUPABASE_URL) {
  console.error('❌  NEXT_PUBLIC_SUPABASE_URL not set in .env.local')
  process.exit(1)
}
if (!ACCESS_TOKEN) {
  console.error('❌  SUPABASE_ACCESS_TOKEN not set in .env.local')
  console.error('    Get one from: https://supabase.com/dashboard/account/tokens')
  process.exit(1)
}

const PROJECT_REF = new URL(SUPABASE_URL).hostname.split('.')[0]
const API_BASE    = 'api.supabase.com'

// ── HTTP helper ────────────────────────────────────────────────────────────
function request (method, pathname, body) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null
    const req = https.request(
      {
        hostname: API_BASE,
        path:     pathname,
        method,
        headers: {
          'Authorization': `Bearer ${ACCESS_TOKEN}`,
          'Content-Type':  'application/json',
          ...(payload ? { 'Content-Length': Buffer.byteLength(payload) } : {}),
        },
      },
      res => {
        let data = ''
        res.on('data', c => { data += c })
        res.on('end', () => {
          try { resolve({ status: res.statusCode, body: JSON.parse(data) }) }
          catch { resolve({ status: res.statusCode, body: data }) }
        })
      }
    )
    req.on('error', reject)
    if (payload) req.write(payload)
    req.end()
  })
}

function sql (query) {
  return request('POST', `/v1/projects/${PROJECT_REF}/database/query`, { query })
}

// ── Migration tracker ──────────────────────────────────────────────────────
const INIT_TRACKER = `
create table if not exists _migrations (
  id          serial primary key,
  filename    text not null unique,
  ran_at      timestamptz default now() not null,
  checksum    text
);
`

async function getRanMigrations () {
  const res = await sql('select filename from _migrations order by id')
  if (res.status !== 200) return new Set()
  return new Set((res.body || []).map(r => r.filename))
}

// ── Runner ─────────────────────────────────────────────────────────────────
async function migrate () {
  const args = process.argv.slice(2)
  const forceAll = args.includes('--all')    // ignore tracker, run all
  const dryRun   = args.includes('--dry')    // print SQL, don't execute

  console.log(`\n🔗  Project: ${PROJECT_REF}`)
  console.log(`📂  Migrations: ${MIGRATIONS_DIR}\n`)

  // Ensure tracker table exists
  if (!dryRun) {
    const initRes = await sql(INIT_TRACKER)
    if (initRes.status !== 200) {
      console.error('❌  Failed to init _migrations table:', initRes.body)
      process.exit(1)
    }
  }

  // Collect migration files, sorted alphabetically (001_ before 002_ etc.)
  const files = fs.readdirSync(MIGRATIONS_DIR)
    .filter(f => f.endsWith('.sql'))
    .sort()

  if (files.length === 0) {
    console.log('⚠️   No .sql files found in migrations directory.')
    return
  }

  const ran = dryRun || forceAll ? new Set() : await getRanMigrations()

  let applied = 0
  let skipped = 0

  for (const file of files) {
    if (!forceAll && ran.has(file)) {
      console.log(`  ⏭   ${file}  (already ran)`)
      skipped++
      continue
    }

    const filepath = path.join(MIGRATIONS_DIR, file)
    const content  = fs.readFileSync(filepath, 'utf8')

    if (dryRun) {
      console.log(`\n── DRY RUN: ${file} ${'─'.repeat(Math.max(0, 60 - file.length))}`)
      console.log(content.slice(0, 500) + (content.length > 500 ? '\n  ... (truncated)' : ''))
      continue
    }

    process.stdout.write(`  ▶   ${file} ... `)

    const res = await sql(content)

    if (res.status !== 200) {
      console.log('FAILED')
      console.error(`\n❌  Error in ${file}:`)
      const err = res.body
      if (Array.isArray(err)) {
        err.forEach(e => console.error(`    ${e.message || JSON.stringify(e)}`))
      } else {
        console.error(`    ${typeof err === 'string' ? err : JSON.stringify(err, null, 2)}`)
      }
      process.exit(1)
    }

    // Record in tracker
    await sql(
      `insert into _migrations (filename) values ('${file.replace(/'/g, "''")}')
       on conflict (filename) do nothing`
    )

    console.log('✅')
    applied++
  }

  console.log(`\n✔   Done — ${applied} applied, ${skipped} skipped.\n`)
}

migrate().catch(err => {
  console.error('❌  Unexpected error:', err.message)
  process.exit(1)
})
