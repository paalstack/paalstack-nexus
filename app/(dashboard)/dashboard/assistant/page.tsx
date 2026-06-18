import { ChatContainer } from '@/components/chat/ChatContainer'
import { PageWrapper } from '@/components/layout/PageWrapper'

export default function AssistantPage() {
  return (
    <PageWrapper className="h-full">
      <div className="max-w-4xl mx-auto h-full flex flex-col" style={{ height: 'calc(100vh - 3.5rem - 3rem)' }}>
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-foreground">AI Assistant</h2>
          <p className="text-muted-foreground text-sm mt-1">Your intelligent knowledge companion</p>
        </div>
        <div className="flex-1 min-h-0">
          <ChatContainer />
        </div>
      </div>
    </PageWrapper>
  )
}
