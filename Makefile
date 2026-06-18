# ── PaalStack Nexus — DB helpers ──────────────────────────────────────────────
# Requires SUPABASE_ACCESS_TOKEN in .env.local
# Get token: https://supabase.com/dashboard/account/tokens

.PHONY: migrate migrate/all migrate/dry migrate/status help

## Run pending migrations
migrate:
	node scripts/migrate.js

## Force-run ALL migrations (ignore tracker — useful after db reset)
migrate/all:
	node scripts/migrate.js --all

## Dry-run: print SQL without executing
migrate/dry:
	node scripts/migrate.js --dry

## Show which migrations have been recorded
migrate/status:
	@node -e " \
	  const https = require('https'); \
	  require('./scripts/migrate.js'); \
	" 2>/dev/null || node scripts/migrate.js --dry

help:
	@echo ""
	@echo "  make migrate          Run pending migrations"
	@echo "  make migrate/all      Force-run all migrations (after db reset)"
	@echo "  make migrate/dry      Dry-run — print SQL only"
	@echo ""
