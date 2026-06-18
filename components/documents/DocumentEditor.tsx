'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import { cn } from '@/lib/utils'

interface DocumentEditorProps {
  content?: object | null
  onUpdate?: (json: object) => void
  editable?: boolean
}

export function DocumentEditor({ content, onUpdate, editable = true }: DocumentEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: 'Start writing…',
      }),
    ],
    content: content ?? '',
    editable,
    onUpdate({ editor }) {
      onUpdate?.(editor.getJSON())
    },
  })

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      {editable && editor && (
        <div className="flex items-center gap-1 px-4 py-2 border-b border-border bg-muted/30 flex-wrap">
          {[
            { label: 'B', action: () => editor.chain().focus().toggleBold().run(), active: editor.isActive('bold'), title: 'Bold' },
            { label: 'I', action: () => editor.chain().focus().toggleItalic().run(), active: editor.isActive('italic'), title: 'Italic' },
            { label: 'S', action: () => editor.chain().focus().toggleStrike().run(), active: editor.isActive('strike'), title: 'Strike' },
            { label: '<>', action: () => editor.chain().focus().toggleCode().run(), active: editor.isActive('code'), title: 'Code' },
          ].map(({ label, action, active, title }) => (
            <button
              key={title}
              onClick={action}
              title={title}
              className={cn(
                'w-7 h-7 text-xs font-bold rounded flex items-center justify-center transition-colors',
                active
                  ? 'bg-primary/20 text-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              )}
            >
              {label}
            </button>
          ))}
          <div className="w-px h-4 bg-border mx-1" />
          {[1, 2, 3].map((level) => (
            <button
              key={level}
              onClick={() => editor.chain().focus().toggleHeading({ level: level as 1 | 2 | 3 }).run()}
              title={`Heading ${level}`}
              className={cn(
                'w-7 h-7 text-xs font-bold rounded flex items-center justify-center transition-colors',
                editor.isActive('heading', { level })
                  ? 'bg-primary/20 text-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              )}
            >
              H{level}
            </button>
          ))}
          <div className="w-px h-4 bg-border mx-1" />
          {[
            { label: '• List', action: () => editor.chain().focus().toggleBulletList().run(), active: editor.isActive('bulletList') },
            { label: '1. List', action: () => editor.chain().focus().toggleOrderedList().run(), active: editor.isActive('orderedList') },
          ].map(({ label, action, active }) => (
            <button
              key={label}
              onClick={action}
              className={cn(
                'px-2 h-7 text-xs font-medium rounded flex items-center justify-center transition-colors',
                active
                  ? 'bg-primary/20 text-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              )}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <EditorContent
        editor={editor}
        className={cn(
          'prose prose-invert max-w-none px-6 py-5 min-h-[400px]',
          '[&_.ProseMirror]:outline-none',
          '[&_.ProseMirror_p.is-editor-empty:first-child::before]:content-[attr(data-placeholder)]',
          '[&_.ProseMirror_p.is-editor-empty:first-child::before]:text-muted-foreground',
          '[&_.ProseMirror_p.is-editor-empty:first-child::before]:float-left',
          '[&_.ProseMirror_p.is-editor-empty:first-child::before]:pointer-events-none',
          '[&_.ProseMirror_p.is-editor-empty:first-child::before]:h-0'
        )}
      />
    </div>
  )
}
