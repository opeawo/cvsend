import type { User } from '@/types/user'

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'anna.mueller@gmail.com',
    name: 'Anna Müller',
    role: 'jobseeker',
    plan: 'professional',
    avatarUrl: null,
    linkedinUrl: 'https://linkedin.com/in/anna-mueller',
    xingUrl: 'https://xing.com/profile/anna-mueller',
    settings: { language: 'de', emailNotifications: true, theme: 'system' },
    createdAt: '2025-11-15T10:30:00Z',
  },
  {
    id: '2',
    email: 'thomas.schmidt@hays.de',
    name: 'Thomas Schmidt',
    role: 'recruiter',
    plan: 'professional',
    company: 'Hays Deutschland',
    avatarUrl: null,
    settings: { language: 'de', emailNotifications: true, theme: 'light' },
    createdAt: '2025-10-01T08:00:00Z',
  },
  {
    id: '3',
    email: 'sarah.weber@randstad.de',
    name: 'Sarah Weber',
    role: 'agency',
    plan: 'agency',
    company: 'Randstad Deutschland',
    avatarUrl: null,
    settings: { language: 'de', emailNotifications: true, theme: 'light' },
    createdAt: '2025-09-20T14:00:00Z',
  },
]
