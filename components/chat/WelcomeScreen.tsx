'use client'

import { motion, type Variants } from 'framer-motion'
import {
  LuFileText,
  LuSquareCheck,
  LuZap,
  LuUsers,
  LuSparkles,
} from 'react-icons/lu'
import { cn } from '@/lib/utils'

interface WelcomeScreenProps {
  onSelectPrompt: (prompt: string) => void
}

type QuadrantConfig = {
  icon: React.ReactNode
  heading: string
  iconBg: string
  iconColor: string
  prompts: string[]
}

const QUADRANTS: QuadrantConfig[] = [
  {
    icon: <LuFileText className="w-4 h-4" />,
    heading: 'Documents',
    iconBg: 'bg-blue-500/10',
    iconColor: 'text-blue-500',
    prompts: ['Create a project brief', 'Summarize my documents'],
  },
  {
    icon: <LuSquareCheck className="w-4 h-4" />,
    heading: 'Tasks',
    iconBg: 'bg-green-500/10',
    iconColor: 'text-green-500',
    prompts: ['Show overdue tasks', 'Create a high-priority task'],
  },
  {
    icon: <LuZap className="w-4 h-4" />,
    heading: 'Workflows',
    iconBg: 'bg-amber-500/10',
    iconColor: 'text-amber-500',
    prompts: ['Create an onboarding workflow', 'Explain workflow nodes'],
  },
  {
    icon: <LuUsers className="w-4 h-4" />,
    heading: 'Team',
    iconBg: 'bg-purple-500/10',
    iconColor: 'text-purple-500',
    prompts: ['Invite a teammate', 'Explain admin permissions'],
  },
]

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
}

export function WelcomeScreen({ onSelectPrompt }: WelcomeScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-4 py-8 gap-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="flex flex-col items-center gap-4 text-center mt-40"
      >
        {/* Avatar */}
        <div className="w-16 h-16 rounded-full bg-linear-to-br from-cyan-500/30 to-primary/40 flex items-center justify-center ring-2 ring-border">
          <LuSparkles className="w-7 h-7 text-cyan-400" />
        </div>

        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Nexus AI</h2>
          <p className="text-sm text-muted-foreground mt-1">Your intelligent workspace copilot</p>
        </div>
      </motion.div>

      {/* Prompt quadrants */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-xl pb-5"
      >
        {QUADRANTS.map((quadrant) => (
          <motion.div
            key={quadrant.heading}
            variants={cardVariants}
            className="bg-card border border-border rounded-xl p-4 flex flex-col gap-3"
          >
            {/* Section heading */}
            <div className="flex items-center gap-2">
              <span className={cn('w-7 h-7 rounded-md flex items-center justify-center shrink-0', quadrant.iconBg, quadrant.iconColor)}>
                {quadrant.icon}
              </span>
              <span className="text-sm font-semibold text-foreground">{quadrant.heading}</span>
            </div>

            {/* Chips */}
            <div className="flex flex-col gap-1.5">
              {quadrant.prompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => onSelectPrompt(prompt)}
                  className="bg-muted hover:bg-muted/80 rounded-lg px-3 py-2 text-sm cursor-pointer transition-colors text-left w-full text-foreground/80 hover:text-foreground"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
