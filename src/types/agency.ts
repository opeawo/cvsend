export interface DeckCandidate {
  id: string
  cvId: string
  candidateName: string
  candidateRole: string
  order: number
  viewCount: number
  avgDuration: number
}

export interface CVDeck {
  id: string
  agencyId: string
  title: string
  description: string
  candidates: DeckCandidate[]
  shareUrl: string | null
  viewCount: number
  createdAt: string
  updatedAt: string
}

export interface AgencyBranding {
  logoUrl: string | null
  primaryColor: string
  companyName: string
  customDomain: string | null
}
