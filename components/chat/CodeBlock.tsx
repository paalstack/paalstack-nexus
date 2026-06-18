'use client'

import dynamic from 'next/dynamic'
import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'
import { LuCopy, LuCheck } from 'react-icons/lu'
import { cn } from '@/lib/utils'
import type { SyntaxHighlighterProps } from 'react-syntax-highlighter'
import type { CSSProperties } from 'react'

type PrismStyle = Record<string, CSSProperties>

const SyntaxHighlighter = dynamic<SyntaxHighlighterProps>(
  () => import('react-syntax-highlighter').then((m) => m.Prism as React.ComponentType<SyntaxHighlighterProps>),
  { ssr: false, loading: () => null }
)

interface CodeBlockProps {
  code: string
  language?: string
  className?: string
}

export function CodeBlock({ code, language = 'text', className }: CodeBlockProps) {
  const { resolvedTheme } = useTheme()
  const [copied, setCopied] = useState(false)
  const [prismStyle, setPrismStyle] = useState<PrismStyle | null>(null)

  useEffect(() => {
    const themeName = resolvedTheme === 'dark' ? 'oneDark' : 'oneLight'
    import('react-syntax-highlighter/dist/esm/styles/prism').then((styles) => {
      setPrismStyle(styles[themeName] as PrismStyle)
    })
  }, [resolvedTheme])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={cn('rounded-lg overflow-hidden border border-border my-3', className)}>
      <div className="flex items-center justify-between px-4 py-2 bg-muted border-b border-border">
        <span className="text-xs font-mono text-muted-foreground lowercase">{language}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          aria-label={copied ? 'Copied' : 'Copy code'}
        >
          {copied ? (
            <>
              <LuCheck className="w-3.5 h-3.5 text-green-500" />
              <span className="text-green-500">Copied!</span>
            </>
          ) : (
            <>
              <LuCopy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      {prismStyle ? (
        <SyntaxHighlighter
          language={language}
          style={prismStyle}
          showLineNumbers
          customStyle={{
            margin: 0,
            borderRadius: 0,
            fontSize: '0.8125rem',
            overflowX: 'auto',
          }}
          lineNumberStyle={{ opacity: 0.4, minWidth: '2.5em' }}
          PreTag="div"
        >
          {code}
        </SyntaxHighlighter>
      ) : (
        <pre className="overflow-x-auto p-4 text-sm font-mono bg-background text-foreground">
          <code>{code}</code>
        </pre>
      )}
    </div>
  )
}
