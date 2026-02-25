import { mockDelay, getFromStorage, saveToStorage } from './api-client'
import { generateShareLinks } from '@/data/generators'
import type { ShareLink, SharePermissions, ShareAccessLog } from '@/types/share'
import { generateId } from '@/lib/utils'

function migrateShares(shares: ShareLink[]): ShareLink[] {
  let migrated = false
  const result = shares.map((share) => {
    if (!share.permissions.accessMode) {
      migrated = true
      return {
        ...share,
        permissions: {
          ...share.permissions,
          accessMode: share.permissions.requirePassword ? 'password' as const : 'public' as const,
          requireEmail: false,
        },
      }
    }
    return share
  })
  if (migrated) saveToStorage('shares', result)
  return result
}

function getStoredShares(userId: string): ShareLink[] {
  let shares = getFromStorage<ShareLink[]>('shares', [])
  if (shares.length === 0) {
    shares = [
      ...generateShareLinks('cv-1', userId),
      ...generateShareLinks('cv-3', userId),
    ]
    saveToStorage('shares', shares)
  }
  shares = migrateShares(shares)
  return shares.filter((s) => s.userId === userId)
}

function getAllShares(): ShareLink[] {
  let shares = getFromStorage<ShareLink[]>('shares', [])
  if (shares.length === 0) {
    shares = [
      ...generateShareLinks('cv-1', '1'),
      ...generateShareLinks('cv-3', '1'),
    ]
    saveToStorage('shares', shares)
  }
  return migrateShares(shares)
}

export const shareService = {
  async getAll(userId: string): Promise<ShareLink[]> {
    await mockDelay()
    return getStoredShares(userId)
  },

  async getByCvId(cvId: string): Promise<ShareLink[]> {
    await mockDelay()
    return getAllShares().filter((s) => s.cvId === cvId)
  },

  async getByUrl(slug: string): Promise<ShareLink | null> {
    await mockDelay()
    return getAllShares().find((s) => s.url.includes(slug) && s.isActive) ?? null
  },

  async create(
    cvId: string,
    userId: string,
    slug: string,
    permissions: SharePermissions
  ): Promise<ShareLink> {
    await mockDelay(500)
    const shares = getAllShares()
    const link: ShareLink = {
      id: generateId(),
      cvId,
      userId,
      url: `cv.de/${slug}`,
      permissions,
      viewCount: 0,
      createdAt: new Date().toISOString(),
      isActive: true,
    }
    shares.push(link)
    saveToStorage('shares', shares)
    return link
  },

  async update(id: string, permissions: Partial<SharePermissions>): Promise<ShareLink | null> {
    await mockDelay(300)
    const shares = getAllShares()
    const index = shares.findIndex((s) => s.id === id)
    if (index === -1) return null
    shares[index] = {
      ...shares[index],
      permissions: { ...shares[index].permissions, ...permissions },
    }
    saveToStorage('shares', shares)
    return shares[index]
  },

  async revoke(id: string): Promise<boolean> {
    await mockDelay()
    const shares = getAllShares()
    const index = shares.findIndex((s) => s.id === id)
    if (index === -1) return false
    shares[index] = { ...shares[index], isActive: false }
    saveToStorage('shares', shares)
    return true
  },

  async validatePassword(slug: string, password: string): Promise<boolean> {
    await mockDelay(300)
    const share = getAllShares().find((s) => s.url.includes(slug) && s.isActive)
    if (!share) return false
    return share.permissions.password === password
  },

  async logEmailAccess(shareLinkId: string, email: string): Promise<void> {
    await mockDelay(200)
    const logs = getFromStorage<ShareAccessLog[]>('share_access_logs', [])
    logs.push({
      id: generateId(),
      shareLinkId,
      email,
      accessedAt: new Date().toISOString(),
    })
    saveToStorage('share_access_logs', logs)
  },

  async getAccessLogs(shareLinkId: string): Promise<ShareAccessLog[]> {
    await mockDelay()
    const logs = getFromStorage<ShareAccessLog[]>('share_access_logs', [])
    return logs.filter((l) => l.shareLinkId === shareLinkId)
  },
}
