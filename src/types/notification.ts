export type NotificationType = 'view' | 'comment' | 'forward' | 'download' | 'expired'

export interface Notification {
  id: string
  userId: string
  type: NotificationType
  title: string
  body: string
  cvId: string | null
  isRead: boolean
  createdAt: string
}
