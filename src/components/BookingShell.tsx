import type { ReactNode } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import bookIcon from '../assets/figma/book.svg'
import calendarIcon from '../assets/figma/calendar.svg'
import chartIcon from '../assets/figma/chart.svg'
import chatIcon from '../assets/figma/chat.svg'
import globeIcon from '../assets/figma/globe.svg'
import handshakeIcon from '../assets/figma/handshake.svg'
import houseIcon from '../assets/figma/house.svg'
import imagesIcon from '../assets/figma/images.svg'
import lightningIcon from '../assets/figma/lightning.svg'
import walletIcon from '../assets/figma/wallet.svg'

type BookingShellProps = {
  children: ReactNode
  current?: 'home' | 'bookings'
  showBookingLink?: boolean
}

const groups = [
  {
    label: 'OVERVIEW',
    links: [
      { label: 'Home', icon: houseIcon, path: '/booking' },
      { label: 'Bookings', icon: calendarIcon, path: '/booking/calls' },
      { label: 'Messages', icon: chatIcon, path: '/booking' },
      { label: 'Analytics', icon: chartIcon, path: '/booking' },
    ],
  },
  {
    label: 'MAIN',
    links: [
      { label: 'Brands & Work', icon: handshakeIcon, path: '/booking' },
      { label: 'DM Automation', icon: lightningIcon, path: '/booking' },
      { label: 'Scheduling Posts', icon: imagesIcon, path: '/booking' },
    ],
  },
  {
    label: 'MORE',
    links: [
      { label: 'Wallet & Earnings', icon: walletIcon, path: '/booking' },
      { label: 'Learn & Earn', icon: bookIcon, path: '/booking' },
    ],
  },
]

export function BookingShell({ children, current = 'bookings', showBookingLink = true }: BookingShellProps) {
  const navigate = useNavigate()
  const [copyStatus, setCopyStatus] = useState('Copy')

  async function copyBookingLink() {
    if (!navigator.clipboard) {
      setCopyStatus('Copy unavailable')
      return
    }

    try {
      await navigator.clipboard.writeText(`${window.location.origin}/book/aisha`)
      setCopyStatus('Copied')
    } catch {
      setCopyStatus('Copy failed')
    }
    window.setTimeout(() => setCopyStatus('Copy'), 2200)
  }

  return (
    <div className="booking-app">
      <aside className="booking-sidebar">
        <div className="sidebar-brand">
          <span className="brand-square" />
          <span>Creators.app</span>
        </div>
        <div className="website-label">YOUR WEBSITE</div>
        <button className="website-pill" type="button">
          <span className="avatar avatar-small">AK</span>
          <span>creators.app/aanya</span>
          <ChevronDown size={15} />
        </button>
        {groups.map((group) => (
          <div className="sidebar-group" key={group.label}>
            <div className="sidebar-group-label">{group.label}</div>
            {group.links.map((link) => {
              const active =
                current === 'bookings' ? link.label === 'Bookings' : link.label === 'Home'
              return (
                <button
                  aria-current={active ? 'page' : undefined}
                  className={`sidebar-link${active ? ' active' : ''}`}
                  key={link.label}
                  onClick={() => navigate(link.path)}
                  type="button"
                >
                  <img src={link.icon} alt="" />
                  <span>{link.label}</span>
                  {link.label === 'Brands & Work' && <span className="notification-dot">3</span>}
                </button>
              )
            })}
          </div>
        ))}
        <button className="profile-pill" type="button">
          <span className="avatar">KD</span>
          <span className="profile-copy">
            <span>Karina Dang</span>
            <small>karinadang.design@gmail.com</small>
          </span>
          <ChevronDown size={15} />
        </button>
      </aside>
      <main className="booking-workspace">{children}</main>
      {showBookingLink && <div className="booking-link-pill">
        <img className="booking-link-globe" src={globeIcon} alt="" />
        <span className="booking-link-copy">
          <small>Your booking page</small>
          <strong>creator.link/aisha</strong>
        </span>
        <button className="link-copy-button" onClick={copyBookingLink} type="button">
          {copyStatus}
        </button>
        <button
          aria-label="Open booking page"
          className="link-open-button"
          onClick={() => navigate('/book/aisha')}
          type="button"
        >
          <ArrowUpRight size={14} />
          Open
        </button>
      </div>}
    </div>
  )
}
