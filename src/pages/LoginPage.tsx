import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthBrand, AuthButton, AuthShell, SocialSignIn } from '../components/AuthShell'
import mobileIcon from '../assets/figma/mobile.svg'

type LoginMode = 'email' | 'phone'

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export function LoginPage() {
  const navigate = useNavigate()
  const [mode, setMode] = useState<LoginMode>('email')
  const [identifier, setIdentifier] = useState('')
  const [error, setError] = useState('')
  const [touched, setTouched] = useState(false)
  const valid =
    mode === 'email'
      ? isValidEmail(identifier.trim())
      : /^\d{10}$/.test(identifier.replace(/\D/g, ''))

  const validationMessage =
    mode === 'email' ? 'Enter a valid email address.' : 'Enter a 10-digit mobile number.'

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!valid) {
      setTouched(true)
      setError(validationMessage)
      return
    }

    const value = mode === 'email' ? identifier.trim().toLowerCase() : identifier.trim()
    sessionStorage.setItem(mode === 'email' ? 'creatorEmail' : 'creatorPhone', value)
    sessionStorage.setItem('creatorAuthMethod', mode)
    sessionStorage.removeItem(mode === 'email' ? 'creatorPhone' : 'creatorEmail')
    if (mode === 'phone') {
      navigate('/login/otp')
      return
    }

    const existingEmail = value === 'aanya@example.com' ||
      value === sessionStorage.getItem('registeredEmail')
    navigate(existingEmail ? '/login/password' : '/login/create-account')
  }

  return (
    <AuthShell className="login-card">
      <section className="login-main">
        <AuthBrand />
        <div className="auth-heading centered">
          <h1>Welcome to Creators.app</h1>
          <p>Please sign in or sign up below.</p>
        </div>
        <form className="login-form" onSubmit={submit} noValidate>
          <div className="field-label-row">
            <label htmlFor="login-identifier">{mode === 'email' ? 'Email' : 'Mobile Number'}</label>
            <button
              className="mode-toggle"
              onClick={() => {
                setMode(mode === 'email' ? 'phone' : 'email')
                setIdentifier('')
                setError('')
                setTouched(false)
              }}
              type="button"
            >
              <img src={mobileIcon} alt="" />
              Use {mode === 'email' ? 'Mobile Number' : 'Email'}
            </button>
          </div>
          <div className={`auth-input-wrap${mode === 'phone' ? ' phone-input-wrap' : ''}`}>
            {mode === 'phone' && <span className="country-code">+91</span>}
            <input
              autoComplete={mode === 'email' ? 'email' : 'tel-national'}
              id="login-identifier"
              inputMode={mode === 'email' ? 'email' : 'numeric'}
              onChange={(event) => {
                setIdentifier(mode === 'phone' ? event.target.value.replace(/\D/g, '').slice(0, 10) : event.target.value)
                setError('')
              }}
              onBlur={() => {
                setTouched(true)
                if (identifier && !valid) setError(validationMessage)
              }}
              placeholder={mode === 'email' ? 'you@email.com' : '98765 43210'}
              type={mode === 'email' ? 'email' : 'tel'}
              value={identifier}
            />
          </div>
          {(error || (touched && identifier && !valid)) && (
            <p className="field-error" role="alert">{error || validationMessage}</p>
          )}
          <AuthButton disabled={!valid}>{`Continue with ${mode === 'email' ? 'Email' : 'Phone'}`}</AuthButton>
        </form>
      </section>
      <div className="auth-divider" />
      <SocialSignIn onContinue={() => navigate('/booking')} />
    </AuthShell>
  )
}
