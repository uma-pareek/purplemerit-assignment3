import { useMemo, useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, CalendarDays, Check, Clock3, Video } from 'lucide-react'
import { Link } from 'react-router-dom'

export function BookingPreviewPage() {
  const [month, setMonth] = useState(new Date(2026, 9, 1))
  const [selectedDate, setSelectedDate] = useState<number | null>(null)
  const [selectedTime, setSelectedTime] = useState('')
  const [step, setStep] = useState<'schedule' | 'details' | 'confirmed'>('schedule')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [note, setNote] = useState('')

  const days = useMemo(() => {
    const offset = (new Date(month.getFullYear(), month.getMonth(), 1).getDay() + 6) % 7
    const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
    return [...Array<null>(offset).fill(null), ...Array.from({ length: count }, (_, index) => index + 1)]
  }, [month])

  const monthLabel = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(month)
  const dateLabel = selectedDate
    ? new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
      .format(new Date(month.getFullYear(), month.getMonth(), selectedDate))
    : ''

  function moveMonth(amount: number) {
    setMonth(new Date(month.getFullYear(), month.getMonth() + amount, 1))
    setSelectedDate(null)
    setSelectedTime('')
  }

  function submitDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStep('confirmed')
  }

  if (step === 'confirmed') {
    return (
      <main className="public-booking-page">
        <div className="public-booking-brand"><span className="brand-square" />Creators.app</div>
        <section className="booking-confirmation">
          <div className="confirmation-icon"><Check size={26} /></div>
          <span className="eyebrow">BOOKING REQUEST SENT</span>
          <h1>You&apos;re all set, {name.split(' ')[0]}.</h1>
          <p>Your request is with Aisha. You&apos;ll receive an email when it&apos;s confirmed.</p>
          <div className="confirmation-summary">
            <strong>1:1 video call with Aisha</strong>
            <span><CalendarDays size={16} />{dateLabel}</span>
            <span><Clock3 size={16} />{selectedTime} · 30 minutes</span>
            <span>₹1,500 · Payment after confirmation</span>
          </div>
          <Link className="outline-button" to="/booking">Return to Creators.app</Link>
        </section>
      </main>
    )
  }

  return (
    <main className="public-booking-page">
      <header className="public-booking-brand"><span className="brand-square" />Creators.app</header>
      <div className="public-booking-layout">
        <aside className="public-creator-card">
          <span className="public-avatar">A</span>
          <span className="eyebrow">CREATOR</span>
          <h1>Aisha</h1>
          <p>Book a one-on-one call and get personal advice from Aisha.</p>
          <div className="creator-call-info"><Video size={16} /> Video call · 30 min</div>
          <div className="creator-call-info"><Clock3 size={16} /> ₹1,500</div>
        </aside>
        {step === 'schedule' ? (
          <section className="public-schedule-card">
            <div className="public-step-heading">
              <span className="eyebrow">1 OF 2 · CHOOSE A TIME</span>
              <h2>Select a date and time</h2>
              <p>Times are shown in Asia/Kolkata (GMT+5:30)</p>
            </div>
            <div className="public-date-time">
              <div className="public-calendar">
                <div className="public-calendar-header">
                  <button aria-label="Previous month" onClick={() => moveMonth(-1)} type="button"><ArrowLeft size={17} /></button>
                  <strong>{monthLabel}</strong>
                  <button aria-label="Next month" onClick={() => moveMonth(1)} type="button"><ArrowRight size={17} /></button>
                </div>
                <div className="public-calendar-grid calendar-weekdays">
                  {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((day) => <span key={day}>{day}</span>)}
                </div>
                <div className="public-calendar-grid">
                  {days.map((day, index) => day === null
                    ? <span className="empty-date" key={`empty-${index}`} />
                    : (
                      <button
                        aria-pressed={selectedDate === day}
                        className={`public-date${selectedDate === day ? ' selected' : ''}`}
                        key={day}
                        onClick={() => { setSelectedDate(day); setSelectedTime('') }}
                        type="button"
                      >
                        {day}
                      </button>
                    ))}
                </div>
              </div>
              <div className="public-time-list">
                <h3>{selectedDate ? `Available times · ${month.toLocaleDateString('en', { month: 'short' })} ${selectedDate}` : 'Available times'}</h3>
                {selectedDate ? ['10:00 AM', '11:30 AM', '2:00 PM', '4:00 PM'].map((time) => (
                  <button
                    aria-pressed={selectedTime === time}
                    className={`public-time${selectedTime === time ? ' selected' : ''}`}
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    type="button"
                  >
                    {time}
                  </button>
                )) : <p className="time-placeholder">Choose a date to see available times.</p>}
              </div>
            </div>
            <div className="public-schedule-footer">
              <span><ShieldIcon /> Your request is confirmed by the creator.</span>
              <button className="dark-button" disabled={!selectedDate || !selectedTime} onClick={() => setStep('details')} type="button">
                Continue <ArrowRight size={15} />
              </button>
            </div>
          </section>
        ) : (
          <section className="public-schedule-card details-card">
            <button className="text-back" onClick={() => setStep('schedule')} type="button"><ArrowLeft size={15} /> Back to times</button>
            <div className="public-step-heading">
              <span className="eyebrow">2 OF 2 · YOUR DETAILS</span>
              <h2>Complete your request</h2>
              <p>{dateLabel} · {selectedTime} · Video call</p>
            </div>
            <form className="public-details-form" onSubmit={submitDetails}>
              <label>
                Your name
                <input autoComplete="name" onChange={(event) => setName(event.target.value)} placeholder="Enter your name" required value={name} />
              </label>
              <label>
                Email address
                <input autoComplete="email" onChange={(event) => setEmail(event.target.value)} placeholder="you@email.com" required type="email" value={email} />
              </label>
              <label>
                Note for Aisha <span>(optional)</span>
                <textarea onChange={(event) => setNote(event.target.value)} placeholder="What would you like to talk about?" rows={3} value={note} />
              </label>
              <div className="public-payment-summary"><span>30-minute video call</span><strong>₹1,500</strong></div>
              <button className="dark-button public-submit" type="submit">Request this call</button>
              <p className="payment-footnote">You&apos;ll only be charged after Aisha accepts your request.</p>
            </form>
          </section>
        )}
      </div>
    </main>
  )
}

function ShieldIcon() {
  return <span aria-hidden="true" className="mini-shield">✓</span>
}
