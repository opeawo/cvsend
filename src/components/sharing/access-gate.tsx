import { useState } from 'react'
import type { ShareLink } from '@/types/share'
import { PasswordGate } from './password-gate'
import { EmailGate } from './email-gate'

interface AccessGateProps {
  share: ShareLink
  slug: string
  children: React.ReactNode
}

export function AccessGate({ share, slug, children }: AccessGateProps) {
  const [granted, setGranted] = useState(() => {
    return sessionStorage.getItem(`access_${share.id}`) === 'granted'
  })

  if (share.permissions.accessMode === 'public' || granted) {
    return <>{children}</>
  }

  if (share.permissions.accessMode === 'password') {
    return <PasswordGate share={share} slug={slug} onGranted={() => setGranted(true)} />
  }

  if (share.permissions.accessMode === 'email') {
    return <EmailGate share={share} onGranted={() => setGranted(true)} />
  }

  return <>{children}</>
}
