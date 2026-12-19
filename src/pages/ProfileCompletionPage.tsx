import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthButton, AuthShell } from '../components/AuthShell'
import { useProfilePhoto } from '../contexts/ProfilePhotoContext'
import { Check, Plus, UserRound, X } from 'lucide-react'

const takenUsernames = new Set(['aanya', 'admin', 'creators'])

export function ProfileCompletionPage() {
  const navigate = useNavigate()
  const fileInput = useRef<HTMLInputElement>(null)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [username, setUsername] = useState('')
  const { photo, setPhoto } = useProfilePhoto()
  const [photoZoom, setPhotoZoom] = useState(1)
  const [pendingPhoto, setPendingPhoto] = useState('')
  const [zoom, setZoom] = useState(1)
  const [error, setError] = useState('')
  const [uploadError, setUploadError] = useState('')

  const normalizedUsername = username.trim().replace(/^@/, '').toLowerCase()
  const usernameValid = /^[a-z0-9._]{3,20}$/.test(normalizedUsername)
  const usernameTaken = takenUsernames.has(normalizedUsername)
  const fullName = `${firstName.trim()} ${lastName.trim()}`.trim()
  const canContinue = firstName.trim().length > 0 && lastName.trim().length > 0 && usernameValid && !usernameTaken

  function choosePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    setUploadError('')
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setUploadError('Choose an image file to upload.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Your image must be smaller than 5 MB.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPendingPhoto(reader.result)
        setZoom(1)
      } else {
        setUploadError('We couldn’t read that image. Please try another file.')
      }
    }
    reader.onerror = () => setUploadError('We couldn’t read that image. Please try another file.')
    reader.readAsDataURL(file)
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!firstName.trim() || !lastName.trim() || !usernameValid || usernameTaken) {
      setError(usernameTaken ? 'This username is already taken.' : 'Enter your first name, last name, and a valid username.')
      return
    }
    sessionStorage.setItem('creatorName', fullName)
    sessionStorage.setItem('creatorUsername', normalizedUsername)
    sessionStorage.setItem('creatorProfileComplete', 'true')
    navigate('/onboarding/website')
  }

  return (
    <AuthShell className="profile-setup-card" screenClassName="profile-setup-screen">
      <div className="auth-heading profile-heading">
        <h1>Complete your profile</h1>
        <p>This is how fans will see you.</p>
      </div>
      <form className="profile-setup-form" onSubmit={submit} noValidate>
        <button aria-label="Add profile photo" className="profile-photo-button" onClick={() => fileInput.current?.click()} type="button">
          {photo ? <span className="profile-photo-image"><img alt="Profile" src={photo} style={{ transform: `scale(${photoZoom})` }} /></span> : <UserRound aria-hidden="true" size={34} strokeWidth={1.8} />}
          <i><Plus size={14} /></i>
        </button>
        <input accept="image/*" className="visually-hidden" onChange={choosePhoto} ref={fileInput} type="file" />
        {uploadError && <p className="field-error" role="alert">{uploadError}</p>}
        <div className="profile-name-fields">
          <label className="profile-field">
            <span>First Name</span>
            <input autoComplete="given-name" onChange={(event) => { setFirstName(event.target.value); setError('') }} placeholder="First name" value={firstName} />
          </label>
          <label className="profile-field">
            <span>Last Name</span>
            <input autoComplete="family-name" onChange={(event) => { setLastName(event.target.value); setError('') }} placeholder="Last name" value={lastName} />
          </label>
        </div>
        <label className="profile-field username-profile-field">
          <span>Choose a username</span>
          <div className={`username-field${usernameTaken ? ' has-error' : ''}`}>
            <input autoComplete="username" onChange={(event) => { setUsername(event.target.value); setError('') }} placeholder="Choose a username" value={username} />
            {usernameValid && !usernameTaken && <Check size={17} />}
          </div>
          <small className="profile-username-preview">creators.app/{normalizedUsername || 'username'}</small>
          {usernameTaken && <small className="field-error">This username is already taken.</small>}
          {username.length > 0 && !usernameValid && <small className="field-error">Use 3–20 letters, numbers, dots or underscores.</small>}
        </label>
        {error && <p className="field-error" role="alert">{error}</p>}
        <AuthButton disabled={!canContinue}>Continue</AuthButton>
      </form>

      {pendingPhoto && (
        <div className="crop-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setPendingPhoto('') }}>
          <section aria-labelledby="crop-title" aria-modal="true" className="crop-dialog" role="dialog">
            <button aria-label="Close crop dialog" className="crop-close" onClick={() => setPendingPhoto('')} type="button"><X size={18} /></button>
            <h2 id="crop-title">Crop your photo</h2>
            <p>Move the slider to adjust how your profile photo appears.</p>
            <div className="crop-preview">
              <img alt="Crop preview" src={pendingPhoto} style={{ transform: `scale(${zoom})` }} />
            </div>
            <label className="zoom-control">Zoom <input max="2" min="1" onChange={(event) => setZoom(Number(event.target.value))} step="0.05" type="range" value={zoom} /></label>
            <div className="crop-actions">
              <button onClick={() => setPendingPhoto('')} type="button">Cancel</button>
              <button className="dark-button" onClick={() => { setPhoto(pendingPhoto); setPhotoZoom(zoom); setPendingPhoto('') }} type="button">Use photo</button>
            </div>
          </section>
        </div>
      )}
    </AuthShell>
  )
}
