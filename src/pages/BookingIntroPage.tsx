import { useNavigate } from 'react-router-dom'
import { BookingShell } from '../components/BookingShell'
import orbitInner from '../assets/figma/orbit-inner.svg'
import orbitMiddle from '../assets/figma/orbit-middle.svg'
import orbitOuter from '../assets/figma/orbit-outer.svg'
import arrowUpRight from '../assets/figma/arrow-up-right.svg'
import handshakeIcon from '../assets/figma/handshake.svg'
import calendarIcon from '../assets/figma/calendar.svg'

export function BookingIntroPage() {
  const navigate = useNavigate()

  return (
    <BookingShell>
      <header className="workspace-header">
        <div>
          <h1>Bookings</h1>
          <p>Get booked for 1:1 calls by fans and brands.</p>
        </div>
      </header>
      <section className="booking-hero">
        <div className="booking-hero-copy">
          <span className="eyebrow">BOOKINGS · 1:1 CALLS</span>
          <h2>Get paid for your time,<br />and let brands come to you</h2>
          <p>
            Fans book paid video or voice calls with you. Brands book calls to talk
            collabs. You set the hours and prices — and approve every request.
          </p>
          <button
            className="dark-button hero-cta"
            onClick={() => navigate('/booking/availability')}
            type="button"
          >
            Set up bookings
            <img src={arrowUpRight} alt="" />
          </button>
          <small>Takes about 3 minutes. Nothing goes live until you share your link.</small>
        </div>
        <div aria-hidden="true" className="booking-hero-art">
          <img className="orbit orbit-outer" src={orbitOuter} alt="" />
          <img className="orbit orbit-middle" src={orbitMiddle} alt="" />
          <img className="orbit orbit-inner" src={orbitInner} alt="" />
          <div className="request-preview">
            <div className="request-summary">
              <span className="request-avatar">P</span>
              <div>
                <strong>Priya Sharma</strong>
                <small>Video · 30 min · Thu 4:00 PM</small>
              </div>
              <b>₹1,500</b>
            </div>
            <div className="request-actions">
              <span>Decline</span>
              <strong>Accept</strong>
            </div>
          </div>
          <div className="brand-tag">
            <img src={handshakeIcon} alt="" />
            Nike wants a collab call
          </div>
        </div>
      </section>
      <section className="setup-card">
        <div className="setup-card-heading">
          <span>GET STARTED · 2 STEPS + 2 OPTIONAL</span>
          <div className="progress-track"><i /><i /></div>
          <small>0 of 2 done</small>
        </div>
        <div className="setup-steps">
          <article className="setup-step">
            <span className="step-number">1</span>
            <h3>Set your hours &amp; prices</h3>
            <p>Pick when people can book you and what each call costs — all on one page.</p>
            <button
              className="dark-button setup-button"
              onClick={() => navigate('/booking/availability')}
              type="button"
            >
              <img src={calendarIcon} alt="" />
              Set hours &amp; prices
            </button>
          </article>
          <article className="setup-step optional-step">
            <span className="step-number">2</span>
            <div className="step-title-row">
              <h3>Let AI take brand calls</h3>
              <span className="optional-chip">Optional</span>
            </div>
            <p>Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.</p>
          </article>
        </div>
      </section>
    </BookingShell>
  )
}
