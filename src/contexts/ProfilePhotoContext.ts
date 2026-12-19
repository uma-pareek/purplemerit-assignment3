import { createContext, useContext } from 'react'

export type ProfilePhotoContextValue = {
  photo: string
  setPhoto: (photo: string) => void
}

export const ProfilePhotoContext = createContext<ProfilePhotoContextValue | null>(null)

export function useProfilePhoto() {
  const context = useContext(ProfilePhotoContext)
  if (!context) throw new Error('useProfilePhoto must be used within ProfilePhotoProvider')
  return context
}
