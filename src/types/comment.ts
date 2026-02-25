export interface Comment {
  id: string
  cvId: string
  authorId: string
  authorName: string
  authorCompany: string
  text: string
  page: number | null
  createdAt: string
}
