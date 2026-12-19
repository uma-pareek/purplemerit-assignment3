import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, Copy, Plus, Shield, X } from 'lucide-react'
import { BookingShell } from '../components/BookingShell'
import caretIcon from '../assets/figma/caret.svg'
import globeIcon from '../assets/figma/globe.svg'

type Slot = { id: string; start: string; end: string }
type ScheduleDay = { name: string; enabled: boolean; slots: Slot[] }
type BlockedPeriod = { id: string; label: string; note: string }
type TabName = 'availability' | 'pricing'

const initialDays: ScheduleDay[] = [
  { name: 'Monday', enabled: true, slots: [{ id: 'm1', start: '10:00', end: '13:00' }, { id: 'm2', start: '15:00', end: '18:00' }] },
  { name: 'Tuesday', enabled: true, slots: [{ id: 't1', start: '10:00', end: '13:00' }, { id: 't2', start: '14:00', end: '18:00' }] },
  { name: 'Wednesday', enabled: true, slots: [{ id: 'w1', start: '10:00', end: '18:00' }] },
  { name: 'Thursday', enabled: true, slots: [{ id: 'th1', start: '11:00', end: '13:00' }, { id: 'th2', start: '14:00', end: '18:00' }] },
  { name: 'Friday', enabled: true, slots: [{ id: 'f1', start: '10:00', end: '16:00' }] },
  { name: 'Saturday', enabled: true, slots: [{ id: 's1', start: '11:00', end: '14:00' }] },
  { name: 'Sunday', enabled: false, slots: [] },
]
const initialRules = { break: '15 min', notice: '24 hours', limit: '30 days ahead' }
const initialBlocked: BlockedPeriod[] = [
  { id: 'travel', label: 'Oct 15–18', note: 'Travelling' },
]

const timeOptions = Array.from({ length: 33 }, (_, index) => {
  const totalMinutes = 6 * 60 + index * 30
  const hour = Math.floor(totalMinutes / 60)
  const minute = totalMinutes % 60
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
})

function displayTime(value: string) {
  const [hourPart, minute] = value.split(':')
  const hour = Number(hourPart)
  const suffix = hour >= 12 ? 'PM' : 'AM'
  return `${hour % 12 || 12}:${minute} ${suffix}`
}

function rangeText(startDay: number, endDay: number, month: Date) {
  const start = new Date(month.getFullYear(), month.getMonth(), startDay)
  const end = new Date(month.getFullYear(), month.getMonth(), endDay)
  const format = (date: Date) => new Intl.DateTimeFormat('en', { weekday: 'short', month: 'short', day: 'numeric' }).format(date)
  const dayCount = Math.abs(endDay - startDay) + 1
  return `${format(start)} – ${format(end)} · ${dayCount} ${dayCount === 1 ? 'day' : 'days'} unavailable`
}

function CalendarPicker({
  month,
  setMonth,
  startDay,
  endDay,
  onSelect,
}: {
  month: Date
  setMonth: (month: Date) => void
  startDay: number
  endDay: number
  onSelect: (day: number) => void
}) {
  const cells = useMemo(() => {
    const offset = (new Date(month.getFullYear(), month.getMonth(), 1).getDay() + 6) % 7
    const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
    return [...Array<null>(offset).fill(null), ...Array.from({ length: count }, (_, index) => index + 1)]
  }, [month])
  const isOctober2026 = month.getFullYear() === 2026 && month.getMonth() === 9

  function moveMonth(amount: number) {
    setMonth(new Date(month.getFullYear(), month.getMonth() + amount, 1))
  }

  return (
    <div className="calendar-picker">
      <div className="calendar-month">
        <button aria-label="Previous month" onClick={() => moveMonth(-1)} type="button"><ChevronLeft size={17} /></button>
        <strong>{new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(month)}</strong>
        <button aria-label="Next month" onClick={() => moveMonth(1)} type="button"><ChevronRight size={17} /></button>
      </div>
      <div className="calendar-grid calendar-weekdays">
        {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((day) => <span key={day}>{day}</span>)}
      </div>
      <div className="calendar-grid calendar-days">
        {cells.map((day, index) => {
          if (day === null) return <span aria-hidden="true" className="empty-date" key={`empty-${index}`} />
          const inRange = day >= Math.min(startDay, endDay) && day <= Math.max(startDay, endDay)
          const isEdge = day === startDay || day === endDay
          const alreadyUnavailable = isOctober2026 && day >= 15 && day <= 18
          return (
            <button
              aria-pressed={inRange}
              className={`calendar-day${inRange ? ' in-range' : ''}${isEdge ? ' range-edge' : ''}${alreadyUnavailable ? ' already-unavailable' : ''}`}
              disabled={alreadyUnavailable}
              key={day}
              onClick={() => onSelect(day)}
              type="button"
            >
              {day}
            </button>
          )
        })}
      </div>
      <p className="calendar-help">
        {isOctober2026 ? 'Oct 15–18 is already unavailable (Travelling)' : 'Choose the days you want to keep unavailable.'}
      </p>
    </div>
  )
}

export function AvailabilityPage() {
  const navigate = useNavigate()
  const [days, setDays] = useState(initialDays)
  const [tab, setTab] = useState<TabName>('availability')
  const [dirty, setDirty] = useState(false)
  const [timezone, setTimezone] = useState('Asia/Kolkata (IST)')
  const [timezoneOpen, setTimezoneOpen] = useState(false)
  const [rules, setRules] = useState(initialRules)
  const [blocked, setBlocked] = useState<BlockedPeriod[]>(initialBlocked)
  const [unavailableOpen, setUnavailableOpen] = useState(false)
  const [calendarMonth, setCalendarMonth] = useState(new Date(2026, 9, 1))
  const [rangeStart, setRangeStart] = useState(20)
  const [rangeEnd, setRangeEnd] = useState(22)
  const [unavailableNote, setUnavailableNote] = useState('Goa shoot')
  const [copyDay, setCopyDay] = useState<string | null>(null)
  const [copyTargets, setCopyTargets] = useState<string[]>([])
  const [unsavedOpen, setUnsavedOpen] = useState(false)
  const [pendingTab, setPendingTab] = useState<TabName | null>(null)
  const [pendingExit, setPendingExit] = useState(false)
  const [toast, setToast] = useState('')
  const [videoPrice, setVideoPrice] = useState('1500')
  const [voicePrice, setVoicePrice] = useState('900')

  const hasBookedConflicts =
    calendarMonth.getFullYear() === 2026 &&
    calendarMonth.getMonth() === 9 &&
    Math.min(rangeStart, rangeEnd) <= 22 &&
    Math.max(rangeStart, rangeEnd) >= 21
  const [callLength, setCallLength] = useState('30 min')

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 3200)
    return () => window.clearTimeout(timer)
  }, [toast])

  function updateDay(name: string, update: (day: ScheduleDay) => ScheduleDay) {
    setDays((current) => current.map((day) => day.name === name ? update(day) : day))
    setDirty(true)
  }

  function updateSlot(dayName: string, slotId: string, key: 'start' | 'end', value: string) {
    updateDay(dayName, (day) => ({
      ...day,
      slots: day.slots.map((slot) => slot.id === slotId ? { ...slot, [key]: value } : slot),
    }))
  }

  function addSlot(dayName: string) {
    updateDay(dayName, (day) => ({
      ...day,
      enabled: true,
      slots: [...day.slots, { id: `${dayName}-${Date.now()}`, start: '14:00', end: '16:00' }],
    }))
  }

  function changeTab(nextTab: TabName) {
    if (nextTab === tab) return
    if (dirty) {
      setPendingTab(nextTab)
      setUnsavedOpen(true)
      return
    }
    setTab(nextTab)
  }

  function save() {
    if (days.some((day) => day.enabled && day.slots.some((slot) => slot.end <= slot.start))) {
      setToast('Each end time must be later than its start time')
      return
    }
    setDirty(false)
    setToast('Availability saved · Your booked calls stay as they are')
    if (pendingTab) {
      setTab(pendingTab)
      setPendingTab(null)
    }
    if (pendingTab || pendingExit) setUnsavedOpen(false)
    if (pendingExit) {
      setPendingExit(false)
      navigate('/booking')
    }
  }

  function discardAndLeave() {
    setDays(initialDays)
    setRules(initialRules)
    setTimezone('Asia/Kolkata (IST)')
    setBlocked(initialBlocked)
    setVideoPrice('1500')
    setVoicePrice('900')
    setCallLength('30 min')
    setDirty(false)
    setUnsavedOpen(false)
    setPendingExit(false)
    if (pendingTab) {
      setTab(pendingTab)
      setPendingTab(null)
    } else {
      navigate('/booking')
    }
  }

  function selectCalendarDay(day: number) {
    if (rangeStart !== rangeEnd) {
      setRangeStart(day)
      setRangeEnd(day)
      return
    }
    setRangeEnd(day)
  }

  function addBlockedDays() {
    const low = Math.min(rangeStart, rangeEnd)
    const high = Math.max(rangeStart, rangeEnd)
    const label = rangeText(low, high, calendarMonth)
    setBlocked((current) => [...current, {
      id: `${Date.now()}`,
      label: `${new Intl.DateTimeFormat('en', { month: 'short' }).format(calendarMonth)} ${low}–${high}`,
      note: unavailableNote || 'Unavailable',
    }])
    setUnavailableOpen(false)
    setDirty(true)
    setToast(`${label} added`)
  }

  function applyCopy() {
    if (copyDay && copyTargets.length > 0) {
      const source = days.find((day) => day.name === copyDay)
      if (source) {
        setDays((current) => current.map((day) => copyTargets.includes(day.name)
          ? { ...day, enabled: source.enabled, slots: source.slots.map((slot) => ({ ...slot, id: `${day.name}-${Date.now()}-${slot.id}` })) }
          : day))
        setDirty(true)
      }
    }
    setCopyDay(null)
  }

  return (
    <BookingShell>
      <div className="availability-topbar">
        <button className="back-to-bookings" onClick={() => {
          if (dirty) {
            setPendingExit(true)
            setUnsavedOpen(true)
          } else {
            navigate('/booking')
          }
        }} type="button">
          <ChevronLeft size={16} /> Bookings
        </button>
        <div className="availability-actions">
          <div className="timezone-control">
            <button className="timezone-button" onClick={() => setTimezoneOpen(!timezoneOpen)} type="button">
              <img src={globeIcon} alt="" />
              {timezone}
              <img className="caret-icon" src={caretIcon} alt="" />
            </button>
            {timezoneOpen && (
              <div className="timezone-menu">
                {['Asia/Kolkata (IST)', 'America/New_York (ET)', 'Europe/London (GMT)', 'America/Los_Angeles (PT)'].map((zone) => (
                  <button key={zone} onClick={() => { setTimezone(zone); setTimezoneOpen(false); setDirty(true) }} type="button">
                    {zone}{timezone === zone && <Check size={14} />}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button className="dark-button save-button" disabled={!dirty} onClick={save} type="button">
            Save availability
          </button>
        </div>
      </div>
      <header className="availability-heading">
        <h1>Availability &amp; pricing</h1>
        <p>Set when people can book you, and what your calls cost.</p>
      </header>
      <div className="availability-tabs" role="tablist" aria-label="Booking settings">
        <button
          aria-selected={tab === 'availability'}
          className={tab === 'availability' ? 'selected' : ''}
          onClick={() => changeTab('availability')}
          role="tab"
          type="button"
        >
          <CalendarDays size={15} /> Availability
        </button>
        <button
          aria-selected={tab === 'pricing'}
          className={tab === 'pricing' ? 'selected' : ''}
          onClick={() => changeTab('pricing')}
          role="tab"
          type="button"
        >
          <span className="pricing-icon">₹</span> Pricing
        </button>
      </div>
      <div className="availability-grid">
        {tab === 'availability' ? (
          <section className="hours-card">
            <div className="card-heading">
              <h2>Weekly hours</h2>
              <p>Set when you&apos;re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent&apos;s hours while it&apos;s on.</p>
            </div>
            <div className="weekly-schedule">
              {days.map((day) => (
                <div className={`week-row${day.enabled ? '' : ' day-off'}`} key={day.name}>
                  <label className="day-checkbox">
                    <input
                      checked={day.enabled}
                      onChange={(event) => updateDay(day.name, (current) => ({
                        ...current,
                        enabled: event.target.checked,
                        slots: event.target.checked && current.slots.length === 0
                          ? [{ id: `${day.name}-${Date.now()}`, start: '10:00', end: '13:00' }]
                          : current.slots,
                      }))}
                      type="checkbox"
                    />
                    <span className="checkmark"><Check size={12} /></span>
                  </label>
                  <strong className="week-day-name">{day.name}</strong>
                  <div className="time-slots">
                    {day.enabled ? day.slots.map((slot) => (
                      <div className="time-range" key={slot.id}>
                        <select
                          aria-label={`${day.name} start time`}
                          onChange={(event) => updateSlot(day.name, slot.id, 'start', event.target.value)}
                          value={slot.start}
                        >
                          {timeOptions.map((time) => <option key={time} value={time}>{displayTime(time)}</option>)}
                        </select>
                        <span>–</span>
                        <select
                          aria-label={`${day.name} end time`}
                          onChange={(event) => updateSlot(day.name, slot.id, 'end', event.target.value)}
                          value={slot.end}
                        >
                          {timeOptions.map((time) => <option key={time} value={time}>{displayTime(time)}</option>)}
                        </select>
                      </div>
                    )) : <span className="unavailable-label">Unavailable</span>}
                    {day.enabled && (
                      <button aria-label={`Add time to ${day.name}`} className="add-slot-button" onClick={() => addSlot(day.name)} type="button">
                        <Plus size={15} />
                      </button>
                    )}
                  </div>
                  <div className="copy-control">
                    <button onClick={() => {
                      setCopyDay(copyDay === day.name ? null : day.name)
                      setCopyTargets([])
                    }} type="button">
                      Copy
                    </button>
                    {copyDay === day.name && (
                      <div className="copy-popover">
                        <strong>Copy hours to</strong>
                        {days.filter((other) => other.name !== day.name).map((other) => (
                          <label key={other.name}>
                            <input
                              checked={copyTargets.includes(other.name)}
                              onChange={(event) => setCopyTargets((current) => event.target.checked
                                ? [...current, other.name]
                                : current.filter((name) => name !== other.name))}
                              type="checkbox"
                            />
                            {other.name}
                          </label>
                        ))}
                        <button className="copy-apply" disabled={!copyTargets.length} onClick={applyCopy} type="button">
                          <Copy size={13} /> Apply
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="schedule-note">
              <Shield size={14} />
              <span>Changes to your hours only apply to new bookings — calls already booked won&apos;t change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.</span>
            </div>
          </section>
        ) : (
          <section className="hours-card pricing-panel">
            <div className="card-heading">
              <h2>Call pricing</h2>
              <p>Set your prices for one-on-one calls. You&apos;ll review every booking request before it&apos;s confirmed.</p>
            </div>
            <div className="price-settings">
              <label className="price-length">
                <span>Call length</span>
                <select onChange={(event) => { setCallLength(event.target.value); setDirty(true) }} value={callLength}>
                  {['15 min', '30 min', '45 min', '60 min'].map((length) => <option key={length}>{length}</option>)}
                </select>
              </label>
              <label className="price-option">
                <span className="price-kind"><span className="price-icon">◉</span><strong>Video call</strong><small>Fans and brands</small></span>
                <span className="price-input"><span>₹</span><input aria-label="Video call price in rupees" inputMode="numeric" min="0" onChange={(event) => { setVideoPrice(event.target.value); setDirty(true) }} type="number" value={videoPrice} /></span>
              </label>
              <label className="price-option">
                <span className="price-kind"><span className="price-icon">◖</span><strong>Voice call</strong><small>Fans and brands</small></span>
                <span className="price-input"><span>₹</span><input aria-label="Voice call price in rupees" inputMode="numeric" min="0" onChange={(event) => { setVoicePrice(event.target.value); setDirty(true) }} type="number" value={voicePrice} /></span>
              </label>
              <div className="schedule-note">
                <Shield size={14} />
                <span>Prices are shown before checkout. Earnings are transferred after the call is completed.</span>
              </div>
            </div>
          </section>
        )}
        <aside className="availability-aside">
          <section className="side-card unavailable-card">
            <h2>Unavailable days</h2>
            <p>No one can book you on these days. If your AI agent is on, it still takes brand calls.</p>
            <div className="blocked-list">
              {blocked.map((period) => (
                <div className="blocked-period" key={period.id}>
                  <span className="blocked-month">
                    <small>{period.label.split(' ')[0].toUpperCase()}</small>
                    <strong>{period.label.replace(/^[A-Za-z]+\s*/, '')}</strong>
                  </span>
                  <span className="blocked-note"><strong>{period.note}</strong><small>Unavailable all day</small></span>
                  <button aria-label={`Remove ${period.note}`} onClick={() => { setBlocked((current) => current.filter((item) => item.id !== period.id)); setDirty(true) }} type="button"><X size={14} /></button>
                </div>
              ))}
            </div>
            <button className="outline-wide-button" onClick={() => setUnavailableOpen(true)} type="button">
              Add unavailable days
            </button>
          </section>
          <section className="side-card rules-card">
            <h2>Booking rules</h2>
            <p>Recommended settings — most creators keep these.</p>
            <RuleSelect
              label="Break between calls"
              onChange={(value) => { setRules((current) => ({ ...current, break: value })); setDirty(true) }}
              options={['0 min', '15 min', '30 min', '60 min']}
              value={rules.break}
            />
            <RuleSelect
              label="Notice before a booking"
              onChange={(value) => { setRules((current) => ({ ...current, notice: value })); setDirty(true) }}
              options={['1 hour', '12 hours', '24 hours', '48 hours']}
              value={rules.notice}
            />
            <RuleSelect
              label="Book up to"
              onChange={(value) => { setRules((current) => ({ ...current, limit: value })); setDirty(true) }}
              options={['7 days ahead', '14 days ahead', '30 days ahead', '60 days ahead']}
              value={rules.limit}
            />
            <button className="reset-rules" onClick={() => {
              setRules({ break: '15 min', notice: '24 hours', limit: '30 days ahead' })
              setDirty(true)
            }} type="button">Reset to recommended</button>
          </section>
          <section className="side-card barter-card">
            <h2>Barter collaborations</h2>
            <p>Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count.</p>
            <strong><span /> Available to you — under 10,000 Instagram followers</strong>
            <p>AI never takes a barter call, even if your AI agent is on. You&apos;ll handle those yourself.</p>
          </section>
        </aside>
      </div>
      {unavailableOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setUnavailableOpen(false) }}>
          <section aria-labelledby="unavailable-title" aria-modal="true" className="unavailable-modal" role="dialog">
            <header className="modal-heading">
              <div>
                <h2 id="unavailable-title">Add unavailable days</h2>
                <p>Pick the days you&apos;re not available. No one can book you on these days.</p>
              </div>
              <button aria-label="Close dialog" onClick={() => setUnavailableOpen(false)} type="button"><X size={17} /></button>
            </header>
            <CalendarPicker
              endDay={rangeEnd}
              month={calendarMonth}
              onSelect={selectCalendarDay}
              setMonth={setCalendarMonth}
              startDay={rangeStart}
            />
            <div className="selected-date-summary"><CalendarDays size={15} />{rangeText(Math.min(rangeStart, rangeEnd), Math.max(rangeStart, rangeEnd), calendarMonth)}</div>
            <label className="note-label" htmlFor="unavailable-note">Note for yourself (optional)</label>
            <input
              className="unavailable-note-input"
              id="unavailable-note"
              onChange={(event) => setUnavailableNote(event.target.value)}
              placeholder="e.g. Travelling"
              value={unavailableNote}
            />
            {hasBookedConflicts && (
              <div className="booked-warning">
                <strong>⚠ &nbsp;2 booked calls fall on these days</strong>
                <span><b>Ananya Rao</b> &nbsp;Wed, Oct 21 · 6:00 PM · Voice</span>
                <span><b>Mamaearth</b> &nbsp;Thu, Oct 22 · 2:00 PM · Video</span>
                <p>These calls stay just booked. If you can&apos;t make one, cancel it from Upcoming — they&apos;ll get your booking link to pick another time.</p>
              </div>
            )}
            <footer className="modal-actions">
              <button className="outline-button" onClick={() => setUnavailableOpen(false)} type="button">Cancel</button>
              <button className="dark-button" onClick={addBlockedDays} type="button">Add unavailable days</button>
            </footer>
          </section>
        </div>
      )}
      {unsavedOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setUnsavedOpen(false) }}>
          <section aria-labelledby="unsaved-title" aria-modal="true" className="unsaved-modal" role="dialog">
            <h2 id="unsaved-title">Save changes to availability?</h2>
            <p>You changed your weekly hours. If you leave now, these changes won&apos;t be saved.</p>
            <div className="unsaved-actions">
              <button className="outline-button" onClick={discardAndLeave} type="button">Discard</button>
              <button className="dark-button" onClick={save} type="button">Save and leave</button>
            </div>
            <button className="keep-editing" onClick={() => { setUnsavedOpen(false); setPendingTab(null); setPendingExit(false) }} type="button">Keep editing</button>
          </section>
        </div>
      )}
      {toast && <div className="save-toast"><Check size={15} />{toast}</div>}
    </BookingShell>
  )
}

function RuleSelect({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: string[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <label className="rule-row">
      <span>{label}</span>
      <span className="rule-select-wrap">
        <select onChange={(event) => onChange(event.target.value)} value={value}>
          {options.map((option) => <option key={option}>{option}</option>)}
        </select>
        <ChevronDown size={12} />
      </span>
    </label>
  )
}
