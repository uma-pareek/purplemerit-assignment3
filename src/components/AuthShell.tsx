import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import background from '../assets/figma/auth-background.png'
import brandMark from '../assets/figma/brand-mark.png'
import arrowLeft from '../assets/figma/arrow-left.svg'
import appleIcon from '../assets/figma/apple.svg'
import googleIcon from '../assets/figma/google.svg'

type AuthShellProps = {
  children: ReactNode
  className?: string
  screenClassName?: string
}

export function AuthShell({ children, className = '', screenClassName = '' }: AuthShellProps) {
  return (
    <main className={`auth-screen ${screenClassName}`}>
      <img className="auth-background" src={background} alt="" />
      <div className="auth-wash" />
      <div className={`auth-card ${className}`}>{children}</div>
    </main>
  )
}

export function AuthBrand() {
  return <img className="auth-brand" src={brandMark} alt="Creators.app" />
}

export function AuthBack({ to = '/login' }: { to?: string }) {
  return (
    <Link aria-label="Back" className="auth-back" to={to}>
      <img src={arrowLeft} alt="" />
    </Link>
  )
}

export function SocialSignIn({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="social-sign-in">
      <button className="social-button" onClick={onContinue} type="button">
        <img src={googleIcon} alt="" />
        Sign in with Google
      </button>
      <button className="social-button" onClick={onContinue} type="button">
        <img src={appleIcon} alt="" />
        Sign in with Apple
      </button>
    </div>
  )
}

export function AuthButton({
  children,
  disabled = false,
  type = 'submit',
  onClick,
}: {
  children: ReactNode
  disabled?: boolean
  type?: 'button' | 'submit'
  onClick?: () => void
}) {
  return (
    <button
      className="auth-submit"
      disabled={disabled}
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  )
}
