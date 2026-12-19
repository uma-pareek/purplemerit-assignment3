import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthBack, AuthButton, AuthShell } from '../components/AuthShell'
import eyeIcon from '../assets/figma/password-eye.svg'

export function CreateAccountPage() {
  const navigate = useNavigate()
  const email = sessionStorage.getItem('creatorEmail') || 'new.creator@example.com'
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const [error, setError] = useState('')
  const [touched, setTouched] = useState(false)
  const valid = password.length >= 8 && /[A-Za-z]/.test(password) && /\d/.test(password) && /[^A-Za-z0-9]/.test(password)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!valid) {
      setError('Use 8+ characters with letters, numbers and a symbol.')
      return
    }
    sessionStorage.setItem('registeredEmail', email.toLowerCase())
    navigate('/onboarding/profile')
  }

  return (
    <AuthShell className="auth-form-card">
      <AuthBack />
      <div className="email-chip">
        <span>{email}</span>
        <Link to="/login">Edit</Link>
      </div>
      <div className="auth-heading">
        <h1>Create a password</h1>
        <p>You&apos;re creating a new Creators.app account.</p>
      </div>
      <form className="auth-password-form" onSubmit={submit} noValidate>
        <div className="password-input-wrap">
          <input
            autoComplete="new-password"
            onChange={(event) => {
              setPassword(event.target.value)
              setError('')
            }}
            onBlur={() => {
              setTouched(true)
              if (password && !valid) setError('Use 8+ characters with letters, numbers and a symbol.')
            }}
            placeholder="Create a password"
            type={visible ? 'text' : 'password'}
            value={password}
          />
          <button
            aria-label={visible ? 'Hide password' : 'Show password'}
            className="password-visibility"
            onClick={() => setVisible(!visible)}
            type="button"
          >
            <img src={eyeIcon} alt="" />
          </button>
        </div>
        <p className="helper-text">Use 8+ characters with a mix of letters, numbers &amp; symbols.</p>
        {(error || (touched && password && !valid)) && (
          <p className="field-error" role="alert">{error || 'Use 8+ characters with letters, numbers and a symbol.'}</p>
        )}
        <AuthButton disabled={!valid}>Create Account</AuthButton>
      </form>
    </AuthShell>
  )
}
