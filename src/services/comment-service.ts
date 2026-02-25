import { mockDelay, getFromStorage, saveToStorage } from './api-client'
import { generateComments } from '@/data/generators'
import type { Comment } from '@/types/comment'
import { generateId } from '@/lib/utils'

function getStoredComments(cvId: string): Comment[] {
  const key = `comments_${cvId}`
  let comments = getFromStorage<Comment[]>(key, [])
  if (comments.length === 0) {
    comments = generateComments(cvId)
    saveToStorage(key, comments)
  }
  return comments
}

export const commentService = {
  async getByCvId(cvId: string): Promise<Comment[]> {
    await mockDelay()
    return getStoredComments(cvId)
  },

  async create(
    cvId: string,
    authorId: string,
    authorName: string,
    authorCompany: string,
    text: string,
    page: number | null
  ): Promise<Comment> {
    await mockDelay(300)
    const key = `comments_${cvId}`
    const comments = getStoredComments(cvId)
    const comment: Comment = {
      id: generateId(),
      cvId,
      authorId,
      authorName,
      authorCompany,
      text,
      page,
      createdAt: new Date().toISOString(),
    }
    comments.push(comment)
    saveToStorage(key, comments)
    return comment
  },
}
