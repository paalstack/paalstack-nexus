// ============================================================
// Shared TypeScript types for PaalStack Nexus
// ============================================================

export interface Profile {
  id: string
  full_name: string | null
  avatar_url: string | null
  email: string | null
  created_at: string
  updated_at: string
}

export interface Team {
  id: string
  name: string
  owner_id: string
  created_at: string
  updated_at: string
}

export interface TeamMember {
  id: string
  team_id: string
  user_id: string
  role: 'owner' | 'admin' | 'member'
  invited_by: string | null
  joined_at: string
  profile?: Profile
}

export interface Document {
  id: string
  title: string
  content: object | null
  user_id: string
  team_id: string | null
  is_public: boolean
  tags: string[]
  created_at: string
  updated_at: string
}

export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'done'
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent'

export interface Task {
  id: string
  title: string
  description: string | null
  status: TaskStatus
  priority: TaskPriority
  due_date: string | null
  user_id: string
  assignee_id: string | null
  team_id: string | null
  document_id: string | null
  tags: string[]
  position: number
  created_at: string
  updated_at: string
}

export interface Workflow {
  id: string
  name: string
  description: string | null
  nodes: WorkflowNodeJSON[]
  edges: WorkflowEdgeJSON[]
  user_id: string
  team_id: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface WorkflowNodeJSON {
  id: string
  type: string
  position: { x: number; y: number }
  data: Record<string, unknown>
}

export interface WorkflowEdgeJSON {
  id: string
  source: string
  target: string
  animated?: boolean
}

export type MessageRole = 'user' | 'assistant' | 'system'

export interface ChatMessage {
  id: string
  role: MessageRole
  content: string
  created_at: string
  streaming?: boolean
  document_context_id?: string | null
}

export interface ActivityLogEntry {
  id: string
  user_id: string
  team_id: string | null
  action: string
  entity_type: 'document' | 'task' | 'workflow' | 'message' | 'team' | 'profile'
  entity_id: string | null
  metadata: Record<string, unknown>
  created_at: string
}

// API response types
export interface ApiError {
  error: string
}

export type ApiResponse<T> = T | ApiError

// Zustand store types (only UI state stores remain)
export interface AuthState {
  user: Profile | null
  loading: boolean
  setUser: (user: Profile | null) => void
  setLoading: (loading: boolean) => void
}

export interface ChatState {
  messages: ChatMessage[]
  input: string
  streaming: boolean
  addMessage: (message: ChatMessage) => void
  updateLastAssistantMessage: (content: string) => void
  setInput: (input: string) => void
  setStreaming: (streaming: boolean) => void
  clearMessages: () => void
}
