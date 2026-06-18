import { toast } from 'sonner'

export const toasts = {
  created: (entity: string) => toast.success(`${entity} created successfully`),
  updated: (entity: string) => toast.success(`${entity} updated successfully`),
  deleted: (entity: string) => toast.success(`${entity} deleted successfully`),
  saved: (entity: string) => toast.success(`${entity} saved successfully`),
  error: (action: string, entity: string, msg?: string) =>
    toast.error(`Unable to ${action} ${entity} ${msg ? `: ${msg}` : ''}`),
  serverFieldError: (msg: string) => toast.error(msg),
  info: (msg: string) => toast.info(msg),
  loading: (msg: string) => toast.loading(msg),
}
