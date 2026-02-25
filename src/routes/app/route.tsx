import { createFileRoute, Outlet } from '@tanstack/react-router'
import { Sidebar } from '@/components/layout/sidebar'
import { Topbar } from '@/components/layout/topbar'
import { useNotificationStore } from '@/stores/notification-store'
import { useEffect } from 'react'

export const Route = createFileRoute('/app')({
  beforeLoad: () => {
    // In a real app, check auth here
  },
  component: DashboardLayout,
})

function DashboardLayout() {
  const { loadNotifications } = useNotificationStore()

  useEffect(() => {
    loadNotifications()
  }, [loadNotifications])

  return (
    <div className="h-screen flex bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
