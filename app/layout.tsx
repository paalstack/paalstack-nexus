import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from 'next-themes'
import { cn } from '@/lib/utils'
import NextTopLoader from 'nextjs-toploader'
import { Toaster } from '@/components/ui/sonner'
import { QueryProvider } from '@/lib/providers/QueryProvider'
import { TooltipProvider } from '@/components/ui/tooltip'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'PaalStack Nexus — AI Ops Platform',
  description:
    'PaalStack Nexus is an AI-powered operations platform with document management, task tracking, workflow builder, and team workspace.',
  keywords: ['AI ops', 'document management', 'workflow builder', 'team workspace', 'Next.js', 'TypeScript', 'Supabase'],
  authors: [{ name: 'PaalStack' }],
  creator: 'PaalStack',
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn(inter.variable)} suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        <NextTopLoader height={5} />
        <QueryProvider>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
            <Toaster richColors closeButton position="top-right" />
            <TooltipProvider>
              {children}
            </TooltipProvider>
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  )
}
