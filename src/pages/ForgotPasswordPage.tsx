import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { AuthBack, AuthButton, AuthShell } from '../components/AuthShell'

export function ForgotPasswordPage() {
  const [email, setEmail] = useState(sessionStorage.getItem('creatorEmail') || '')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.')
      return
    }
    setSent(true)
  }

  return (
    <AuthShell className="auth-form-card">
      <AuthBack to="/login/password" />
      <div className="auth-heading">
        <h1>{sent ? 'Check your inbox' : 'Reset your password'}</h1>
        <p>
          {sent
            ? `We sent a password reset link to ${email}.`
            : 'Enter your email and we’ll send you a link to reset your password.'}
        </p>
      </div>
      {!sent && (
        <form className="auth-password-form" onSubmit={submit} noValidate>
          <input
            autoComplete="email"
            onChange={(event) => {
              setEmail(event.target.value)
              setError('')
            }}
            placeholder="you@email.com"
            type="email"
            value={email}
          />
          {error && <p className="field-error" role="alert">{error}</p>}
          <AuthButton disabled={!email}>Send reset link</AuthButton>
        </form>
      )}
      {sent && <Link className="auth-switch-link" to="/login">Back to sign in</Link>}
    </AuthShell>
  )
}
