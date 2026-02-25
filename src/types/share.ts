export type AccessMode = 'public' | 'email' | 'password'

export interface SharePermissions {
  accessMode: AccessMode
  allowDownload: boolean
  watermarkEnabled: boolean
  watermarkText: string
  requirePassword: boolean
  password: string | null
  requireEmail: boolean
  expiryEnabled: boolean
  expiresAt: string | null
  notifyOnView: boolean
  maxViews: number | null
}

export interface ShareLink {
  id: string
  cvId: string
  userId: string
  url: string
  permissions: SharePermissions
  viewCount: number
  createdAt: string
  isActive: boolean
}

export interface ShareAccessLog {
  id: string
  shareLinkId: string
  email: string
  accessedAt: string
}
