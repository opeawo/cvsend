export type CVStatus = 'draft' | 'active' | 'archived'

export interface CV {
  id: string
  userId: string
  title: string
  slug: string
  fileName: string
  fileUrl: string
  fileSize: number
  pageCount: number
  status: CVStatus
  viewCount: number
  createdAt: string
  updatedAt: string
}

export interface CVCreateInput {
  title: string
  slug: string
  fileName: string
  fileUrl: string
  fileSize: number
  pageCount: number
}
