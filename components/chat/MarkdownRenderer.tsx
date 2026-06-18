'use client'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeSanitize from 'rehype-sanitize'
import Link from 'next/link'
import type { Components } from 'react-markdown'
import { CodeBlock } from './CodeBlock'
import {
  TableRenderer,
  TableHead,
  TableBody,
  TableRow,
  TableHeader,
  TableCell,
} from './TableRenderer'
import { cn } from '@/lib/utils'

interface MarkdownRendererProps {
  content: string
  className?: string
}

const components: Components = {
  h1: ({ children }) => (
    <h1 className="text-2xl font-bold mt-6 mb-3 first:mt-0">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-xl font-semibold mt-5 mb-2 first:mt-0">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-lg font-semibold mt-4 mb-2 first:mt-0">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="leading-7 [&:not(:first-child)]:mt-3">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc pl-5 space-y-1 mt-2">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal pl-5 space-y-1 mt-2">{children}</ol>
  ),
  li: ({ children, className }) => {
    const isTaskItem = className?.includes('task-list-item')
    if (isTaskItem) {
      return <li className="flex items-start gap-2 list-none">{children}</li>
    }
    return <li className="leading-relaxed">{children}</li>
  },
  code: ({ children, className }) => {
    const match = /language-(\w+)/.exec(className ?? '')
    const language = match?.[1] ?? 'text'
    const isBlock = className?.startsWith('language-')

    if (isBlock) {
      return (
        <CodeBlock code={String(children).replace(/\n$/, '')} language={language} />
      )
    }

    return (
      <code className="bg-muted rounded px-1 py-0.5 font-mono text-sm text-foreground">
        {children}
      </code>
    )
  },
  pre: ({ children }) => <>{children}</>,
  table: ({ children }) => <TableRenderer>{children}</TableRenderer>,
  thead: ({ children }) => <TableHead>{children}</TableHead>,
  tbody: ({ children }) => <TableBody>{children}</TableBody>,
  tr: ({ children }) => <TableRow>{children}</TableRow>,
  th: ({ children }) => <TableHeader>{children}</TableHeader>,
  td: ({ children }) => <TableCell>{children}</TableCell>,
  a: ({ href, children }) => {
    if (!href) return <span>{children}</span>
    const isInternal = href.startsWith('/')
    if (isInternal) {
      return (
        <Link href={href} className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity">
          {children}
        </Link>
      )
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity"
      >
        {children}
      </a>
    )
  },
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-primary/50 pl-4 italic text-muted-foreground my-3">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="border-border my-4" />,
  img: ({ src, alt }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt ?? ''} className="max-w-full rounded-lg my-3" />
  ),
  strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
  em: ({ children }) => <em className="italic">{children}</em>,
}

export function MarkdownRenderer({ content, className }: MarkdownRendererProps) {
  return (
    <div className={cn('text-sm leading-relaxed', className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSanitize]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
