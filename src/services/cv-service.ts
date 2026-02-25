import { mockDelay, getFromStorage, saveToStorage } from './api-client'
import { initialCVs } from '@/data/cvs'
import type { CV, CVCreateInput } from '@/types/cv'
import { generateId } from '@/lib/utils'

export const cvService = {
  async getAll(userId?: string): Promise<CV[]> {
    await mockDelay()
    const cvs = getFromStorage('cvs', initialCVs)
    return userId ? cvs.filter((cv) => cv.userId === userId) : cvs
  },

  async getById(id: string): Promise<CV | null> {
    await mockDelay()
    const cvs = getFromStorage('cvs', initialCVs)
    return cvs.find((cv) => cv.id === id) ?? null
  },

  async getBySlug(slug: string): Promise<CV | null> {
    await mockDelay()
    const cvs = getFromStorage('cvs', initialCVs)
    return cvs.find((cv) => cv.slug === slug) ?? null
  },

  async create(userId: string, input: CVCreateInput): Promise<CV> {
    await mockDelay(500)
    const cvs = getFromStorage('cvs', initialCVs)
    const newCV: CV = {
      id: generateId(),
      userId,
      ...input,
      status: 'active',
      viewCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    cvs.push(newCV)
    saveToStorage('cvs', cvs)
    return newCV
  },

  async update(id: string, updates: Partial<CV>): Promise<CV | null> {
    await mockDelay()
    const cvs = getFromStorage('cvs', initialCVs)
    const index = cvs.findIndex((cv) => cv.id === id)
    if (index === -1) return null
    cvs[index] = { ...cvs[index], ...updates, updatedAt: new Date().toISOString() }
    saveToStorage('cvs', cvs)
    return cvs[index]
  },

  async delete(id: string): Promise<boolean> {
    await mockDelay()
    const cvs = getFromStorage('cvs', initialCVs)
    const filtered = cvs.filter((cv) => cv.id !== id)
    if (filtered.length === cvs.length) return false
    saveToStorage('cvs', filtered)
    return true
  },
}
