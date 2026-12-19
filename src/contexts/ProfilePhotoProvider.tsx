import { useState, type ReactNode } from 'react'
import { ProfilePhotoContext } from './ProfilePhotoContext'

export function ProfilePhotoProvider({ children }: { children: ReactNode }) {
  const [photo, setPhoto] = useState('')
  return (
    <ProfilePhotoContext.Provider value={{ photo, setPhoto }}>
      {children}
    </ProfilePhotoContext.Provider>
  )
}
