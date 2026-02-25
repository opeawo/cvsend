export type UserRole = 'jobseeker' | 'recruiter' | 'agency'
export type PlanTier = 'free' | 'professional' | 'agency'

export interface UserSettings {
  language: 'de' | 'en'
  emailNotifications: boolean
  theme: 'light' | 'dark' | 'system'
}

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  plan: PlanTier
  company?: string
  avatarUrl: string | null
  linkedinUrl?: string
  xingUrl?: string
  settings: UserSettings
  createdAt: string
}
