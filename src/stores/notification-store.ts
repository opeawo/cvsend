import { create } from 'zustand'
import type { Notification } from '@/types/notification'
import { getFromStorage, saveToStorage } from '@/lib/storage'

interface NotificationState {
  notifications: Notification[]
  unreadCount: number
  addNotification: (n: Notification) => void
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  loadNotifications: () => void
}

export const useNotificationStore = create<NotificationState>()((set, get) => ({
  notifications: [],
  unreadCount: 0,
  addNotification: (n) => {
    const notifications = [n, ...get().notifications]
    const unreadCount = notifications.filter((x) => !x.isRead).length
    set({ notifications, unreadCount })
    saveToStorage('notifications', notifications)
  },
  markAsRead: (id) => {
    const notifications = get().notifications.map((n) =>
      n.id === id ? { ...n, isRead: true } : n
    )
    const unreadCount = notifications.filter((x) => !x.isRead).length
    set({ notifications, unreadCount })
    saveToStorage('notifications', notifications)
  },
  markAllAsRead: () => {
    const notifications = get().notifications.map((n) => ({ ...n, isRead: true }))
    set({ notifications, unreadCount: 0 })
    saveToStorage('notifications', notifications)
  },
  loadNotifications: () => {
    const notifications = getFromStorage<Notification[]>('notifications', [])
    const unreadCount = notifications.filter((x) => !x.isRead).length
    set({ notifications, unreadCount })
  },
}))
