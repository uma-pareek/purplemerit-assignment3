import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthBack, AuthButton, AuthShell } from '../components/AuthShell'
import eyeIcon from '../assets/figma/password-eye.svg'

export function PasswordPage() {
  const navigate = useNavigate()
  const email = sessionStorage.getItem('creatorEmail') || 'aanya@example.com'
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const [error, setError] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!password) {
      setError('Enter your password to continue.')
      return
    }
    if (['wrong', 'incorrect', 'wrongpassword'].includes(password.toLowerCase())) {
      setError('That password doesn’t match. Try again.')
      return
    }
    sessionStorage.setItem('signedIn', 'true')
    navigate('/booking')
  }

  return (
    <AuthShell className="auth-form-card">
      <AuthBack />
      <div className="email-chip">
        <span>{email}</span>
        <Link to="/login">Edit</Link>
      </div>
      <div className="auth-heading">
        <h1>Enter your password</h1>
        <p>Welcome back! Enter your password to continue.</p>
      </div>
      <form className="auth-password-form" onSubmit={submit} noValidate>
        <div className="password-input-wrap">
          <input
            autoComplete="current-password"
            onChange={(event) => {
              setPassword(event.target.value)
              setError('')
            }}
            placeholder="Enter your password"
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
        {error && <p className="field-error" role="alert">{error}</p>}
        <div className="forgot-row">
          <Link to="/login/forgot-password">Forgot password?</Link>
        </div>
        <AuthButton disabled={!password}>Log In</AuthButton>
        <Link className="auth-switch-link" to="/login/create-account">
          New to Creators.app? Create an account
        </Link>
      </form>
    </AuthShell>
  )
}
