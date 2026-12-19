import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthBack, AuthButton, AuthShell } from '../components/AuthShell'

export function OtpPage() {
  const navigate = useNavigate()
  const phone = sessionStorage.getItem('creatorPhone') || '9876543210'
  const [code, setCode] = useState('')
  const [seconds, setSeconds] = useState(30)
  const [error, setError] = useState('')

  useEffect(() => {
    if (seconds === 0) return
    const timer = window.setTimeout(() => setSeconds((value) => value - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [seconds])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (code.length !== 6) {
      setError('Enter the 6-digit verification code.')
      return
    }
    if (code !== '123456') {
      setError('That code doesn’t match. Try again.')
      return
    }
    navigate('/onboarding/profile')
  }

  const formattedPhone = phone.length === 10 ? `${phone.slice(0, 5)} ${phone.slice(5)}` : phone

  return (
    <AuthShell className="auth-form-card otp-card">
      <AuthBack />
      <div className="auth-heading">
        <h1>Enter verification code</h1>
        <p>We sent a 6-digit code to +91 {formattedPhone}.</p>
      </div>
      <form className="otp-form" onSubmit={submit} noValidate>
        <div aria-label="Verification code digits" className="otp-digits">
          {Array.from({ length: 6 }, (_, index) => (
            <span className="otp-digit" key={index}>{code[index] || ''}</span>
          ))}
          <input
            aria-label="Verification code"
            autoComplete="one-time-code"
            autoFocus
            inputMode="numeric"
            maxLength={6}
            onChange={(event) => {
              setCode(event.target.value.replace(/\D/g, '').slice(0, 6))
              setError('')
            }}
            value={code}
          />
        </div>
        {error && <p className="field-error" role="alert">{error}</p>}
        <div className="resend-row">
          <span>Didn&apos;t get a code?</span>
          {seconds > 0 ? (
            <span>Resend in 00:{String(seconds).padStart(2, '0')}</span>
          ) : (
            <button onClick={() => setSeconds(30)} type="button">Resend code</button>
          )}
        </div>
        <AuthButton disabled={code.length !== 6}>Verify</AuthButton>
      </form>
    </AuthShell>
  )
}
