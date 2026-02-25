import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, UserRole } from '@/types/user'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (user: User) => void
  logout: () => void
  switchRole: (role: UserRole) => void
  updateUser: (updates: Partial<User>) => void
}

const defaultUser: User = {
  id: '1',
  email: 'anna.mueller@gmail.com',
  name: 'Anna Müller',
  role: 'jobseeker',
  plan: 'professional',
  avatarUrl: null,
  linkedinUrl: 'https://linkedin.com/in/anna-mueller',
  xingUrl: 'https://xing.com/profile/anna-mueller',
  settings: {
    language: 'de',
    emailNotifications: true,
    theme: 'system',
  },
  createdAt: '2025-11-15T10:30:00Z',
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: defaultUser,
      isAuthenticated: true,
      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
      switchRole: (role) =>
        set((state) => ({
          user: state.user ? { ...state.user, role } : null,
        })),
      updateUser: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        })),
    }),
    { name: 'cvde_auth' }
  )
)
