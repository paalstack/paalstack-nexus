'use client'

import { useState } from 'react'
import {
  LuCopy,
  LuCheck,
  LuRefreshCw,
  LuThumbsUp,
  LuThumbsDown,
  LuPencil,
  LuSend,
} from 'react-icons/lu'
import { cn } from '@/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

interface MessageActionsProps {
  role: 'user' | 'assistant'
  content: string
  messageId: string
  onRegenerate?: () => void
  onEdit?: (id: string, content: string) => void
}

export function MessageActions({
  role,
  content,
  messageId,
  onRegenerate,
  onEdit,
}: MessageActionsProps) {
  const [copied, setCopied] = useState(false)
  const [thumbUp, setThumbUp] = useState(false)
  const [thumbDown, setThumbDown] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const [editedContent, setEditedContent] = useState(content)

  const hasChanged = editedContent.trim() !== content.trim()

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleThumbUp = () => {
    setThumbUp((prev) => !prev)
    if (thumbDown) setThumbDown(false)
  }

  const handleThumbDown = () => {
    setThumbDown((prev) => !prev)
    if (thumbUp) setThumbUp(false)
  }

  const handleOpenEdit = () => {
    setEditedContent(content)
    setEditOpen(true)
  }

  const handleSubmitEdit = () => {
    if (!hasChanged) return
    onEdit?.(messageId, editedContent.trim())
    setEditOpen(false)
  }

  return (
    <>
      <div
        className={cn(
          'flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity mt-1',
          role === 'user' ? 'justify-end' : 'justify-start'
        )}
      >
        <ActionButton onClick={handleCopy} title={copied ? 'Copied!' : 'Copy'}>
          {copied ? (
            <LuCheck className="w-3.5 h-3.5 text-green-500" />
          ) : (
            <LuCopy className="w-3.5 h-3.5" />
          )}
        </ActionButton>

        {role === 'assistant' && (
          <>
            <ActionButton onClick={onRegenerate} title="Regenerate">
              <LuRefreshCw className="w-3.5 h-3.5" />
            </ActionButton>
            <ActionButton
              onClick={handleThumbUp}
              title="Helpful"
              active={thumbUp}
            >
              <LuThumbsUp className="w-3.5 h-3.5" />
            </ActionButton>
            <ActionButton
              onClick={handleThumbDown}
              title="Not helpful"
              active={thumbDown}
            >
              <LuThumbsDown className="w-3.5 h-3.5" />
            </ActionButton>
          </>
        )}

        {role === 'user' && (
          <ActionButton onClick={handleOpenEdit} title="Edit">
            <LuPencil className="w-3.5 h-3.5" />
          </ActionButton>
        )}
      </div>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit message</DialogTitle>
          </DialogHeader>

          <Textarea
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
            className="min-h-24 resize-none"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                handleSubmitEdit()
              }
            }}
          />

          <DialogFooter showCloseButton={false}>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button onClick={handleSubmitEdit} disabled={!editedContent.trim() || !hasChanged}>
              <LuSend className="w-3.5 h-3.5" />
              Send
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

interface ActionButtonProps {
  onClick?: () => void
  title: string
  active?: boolean
  children: React.ReactNode
}

function ActionButton({ onClick, title, active, children }: ActionButtonProps) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={cn(
        'p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors',
        active && 'text-primary bg-primary/10 hover:text-primary'
      )}
    >
      {children}
    </button>
  )
}
