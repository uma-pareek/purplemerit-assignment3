import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight, Bell, CalendarDays, Check, ChevronRight, Clock3, Handshake,
  MoreHorizontal, Phone, Sparkles, Video, Wallet, X,
} from 'lucide-react'
import { BookingShell } from '../components/BookingShell'
import { CallRequestDetailPanel, type CallRequest } from '../components/booking/CallRequestDetailPanel'
import { DeclineRequestModal } from '../components/booking/DeclineRequestModal'

const initialRequests: CallRequest[] = [
  {
    id: 'priya',
    name: 'Priya Sharma',
    handle: '@priya.wellness',
    type: 'Video',
    duration: 30,
    amount: '₹1,500',
    date: 'Thu, Oct 8',
    time: '4:00 – 4:30 PM',
    deadline: '22h',
    message: 'Excited to chat about my wellness routine and how you stay consistent!',
    firstTime: true,
    conflict: '1 other request for this time · the first request gets priority',
    audience: 'Fans',
  },
  {
    id: 'rohan',
    name: 'Rohan Mehta',
    handle: '@rohan.lifts',
    type: 'Voice',
    duration: 15,
    amount: '₹800',
    date: 'Fri, Oct 9',
    time: '11:00 – 11:15 AM',
    deadline: '40h',
    message: 'Quick fitness Q&A, following up on your latest training post.',
    audience: 'Fans',
  },
  {
    id: 'zomato',
    name: 'Zomato',
    handle: '@zomato',
    type: 'Video',
    duration: 30,
    amount: '₹12,000',
    date: 'Fri, Oct 9',
    time: '2:00 – 2:30 PM',
    deadline: '18h',
    message: 'We’d love to discuss a creator partnership for our upcoming campaign.',
    firstTime: true,
    audience: 'Brands',
  },
  {
    id: 'mamaearth',
    name: 'Mamaearth',
    handle: '@mamaearth.in',
    type: 'Voice',
    duration: 20,
    amount: '₹8,000',
    date: 'Mon, Oct 12',
    time: '12:00 – 12:20 PM',
    deadline: '31h',
    message: 'Can we chat about an upcoming wellness collaboration?',
    audience: 'Brands',
  },
]

type UpcomingCall = {
  id: string
  name: string
  day: string
  date: string
  time: string
  kind: string
  duration: number
  amount: string
}

const initialUpcoming: UpcomingCall[] = [
  { id: 'kabir', name: 'Kabir Singh', day: 'TODAY', date: '5', time: '4:00 – 4:30 PM', kind: 'Video', duration: 30, amount: '₹1,500' },
  { id: 'ananya', name: 'Ananya Rao', day: 'WED', date: '7', time: '6:00 – 6:15 PM', kind: 'Voice', duration: 15, amount: '₹800' },
  { id: 'meera', name: 'Meera Iyer', day: 'SAT', date: '10', time: '12:00 – 12:30 PM', kind: 'Video', duration: 30, amount: '₹1,500' },
]

function getVisibleRequests() {
  return initialRequests.filter((request) => sessionStorage.getItem(`call-request:${request.id}`) !== 'declined' &&
    sessionStorage.getItem(`call-request:${request.id}`) !== 'accepted')
}

function toUpcomingCall(request: CallRequest): UpcomingCall {
  return {
    id: `accepted-${request.id}`,
    name: request.name,
    day: request.date.split(',')[0].toUpperCase(),
    date: request.date.slice(-1),
    time: request.time,
    kind: request.type,
    duration: request.duration,
    amount: request.amount,
  }
}

function getAcceptedCalls() {
  return initialRequests
    .filter((request) => sessionStorage.getItem(`call-request:${request.id}`) === 'accepted' &&
      sessionStorage.getItem(`call-upcoming:accepted-${request.id}`) !== 'cancelled')
    .map(toUpcomingCall)
}

function getCancelledCalls() {
  const ids = [...initialUpcoming.map((call) => call.id), ...getAcceptedCalls().map((call) => call.id)]
  return new Set(ids.filter((id) => sessionStorage.getItem(`call-upcoming:${id}`) === 'cancelled'))
}

export function CallManagementPage() {
  const navigate = useNavigate()
  const [audience, setAudience] = useState<'Fans' | 'Brands'>('Fans')
  const [requests, setRequests] = useState<CallRequest[]>(getVisibleRequests)
  const [acceptedCalls, setAcceptedCalls] = useState<UpcomingCall[]>(getAcceptedCalls)
  const [cancelledCalls, setCancelledCalls] = useState<Set<string>>(getCancelledCalls)
  const [selectedRequest, setSelectedRequest] = useState<CallRequest | null>(null)
  const [decliningRequest, setDecliningRequest] = useState<CallRequest | null>(null)
  const [undoRequest, setUndoRequest] = useState<CallRequest | null>(null)
  const [notice, setNotice] = useState('')
  const [menuFor, setMenuFor] = useState<string | null>(null)
  const [cancelTarget, setCancelTarget] = useState<string | null>(null)
  const [showPast, setShowPast] = useState(false)
  const [showAudienceControls, setShowAudienceControls] = useState(false)
  const [notification] = useState<'reminder' | 'live' | null>(() => {
    const scenario = new URLSearchParams(window.location.search).get('notification')
    return scenario === 'reminder' || scenario === 'live' ? scenario : null
  })
  const [dismissedNotification, setDismissedNotification] = useState(false)
  const audienceControlsVisible = showAudienceControls || selectedRequest !== null || decliningRequest !== null
  const summaryStatsVisible = selectedRequest !== null || decliningRequest !== null || undoRequest !== null
  const visibleRequests = requests.filter((request) => request.audience === audience)
  const allUpcoming = [...initialUpcoming.filter((call) => !cancelledCalls.has(call.id)), ...acceptedCalls]
  const currentCall = allUpcoming[0]
  const reminderCall = currentCall || initialUpcoming[0]

  function acceptRequest(request: CallRequest) {
    sessionStorage.setItem(`call-request:${request.id}`, 'accepted')
    setRequests((current) => current.filter((item) => item.id !== request.id))
    setAcceptedCalls((current) => [toUpcomingCall(request), ...current])
    setNotice(`${request.name}’s call is confirmed and added to your upcoming calls.`)
    setUndoRequest(null)
    setSelectedRequest(null)
    setDecliningRequest(null)
  }

  function declineRequest(request: CallRequest, reason: string, message: string, sendLink: boolean) {
    sessionStorage.setItem(`call-request:${request.id}`, 'declined')
    sessionStorage.setItem(`call-request:${request.id}:reason`, reason)
    if (message.trim()) sessionStorage.setItem(`call-request:${request.id}:message`, message.trim())
    sessionStorage.setItem(`call-request:${request.id}:booking-link-sent`, String(sendLink))
    setRequests((current) => current.filter((item) => item.id !== request.id))
    setNotice(`Request declined · ${request.name.split(' ')[0]} is refunded ${request.amount}`)
    setUndoRequest(request)
    setSelectedRequest(null)
    setDecliningRequest(null)
    setMenuFor(null)
  }

  function undoDecline() {
    if (!undoRequest) return
    sessionStorage.removeItem(`call-request:${undoRequest.id}`)
    sessionStorage.removeItem(`call-request:${undoRequest.id}:reason`)
    sessionStorage.removeItem(`call-request:${undoRequest.id}:message`)
    sessionStorage.removeItem(`call-request:${undoRequest.id}:booking-link-sent`)
    setRequests(getVisibleRequests())
    setUndoRequest(null)
    setNotice('')
  }

  function cancelUpcoming(id: string) {
    sessionStorage.setItem(`call-upcoming:${id}`, 'cancelled')
    setAcceptedCalls((current) => current.filter((call) => call.id !== id))
    setCancelledCalls((current) => new Set(current).add(id))
    setNotice('The call was cancelled. The fan will be notified.')
    setUndoRequest(null)
    setCancelTarget(null)
    setMenuFor(null)
  }

  return (
    <BookingShell showBookingLink={selectedRequest !== null}>
      <div className="calls-page">
        <header className="calls-header">
          <div>
            <h1>Calls</h1>
            <p>Manage 1:1 call requests from fans and brands.</p>
          </div>
          <div className="calls-header-actions">
            <button className="outline-button" onClick={() => navigate('/booking/availability')} type="button"><CalendarDays size={16} />Manage availability</button>
            {audienceControlsVisible && <button className="outline-button brand-call-action" onClick={() => setAudience('Brands')} type="button"><Handshake size={16} />Schedule a brand call</button>}
          </div>
        </header>

        {notice && <div className={`call-status-notice${undoRequest ? ' call-status-toast' : ''}`} role="status"><Check size={16} /><span>{notice}</span>{undoRequest ? <button className="call-toast-undo" onClick={undoDecline} type="button">Undo</button> : <button aria-label="Dismiss message" onClick={() => { setNotice(''); setUndoRequest(null) }} type="button"><X size={16} /></button>}</div>}

        <section className="call-stats">
          <article className="call-stat-card">
            <div className="call-stat-label"><Video size={16} />Total live streams</div>
            <strong>1,000</strong><small>↗ +12 from last week</small>
          </article>
          <article className="call-stat-card">
            <div className="call-stat-label"><Video size={16} />Total video calls</div>
            <strong>1,000</strong><small>↗ +12 from last week</small>
          </article>
          <article className="call-stat-card earnings-stat">
            <div className="call-stat-label"><Phone size={16} />Total audio calls</div>
            <strong>1,000</strong><small>↗ +12 from last week</small>
          </article>
          <article className="call-stat-card earnings-stat">
            <div className="call-stat-label"><CalendarDays size={16} />Total bookings</div>
            <strong>1,000</strong><small>↗ +12 from last week</small>
          </article>
        </section>

        <div className="calls-content-grid">
          <section className="calls-list-column">
            <div className={`calls-tabs-row${audienceControlsVisible ? ' calls-tabs-expanded' : ''}`}>
              {audienceControlsVisible && <div aria-label="Audience" className="audience-tabs" role="tablist">
                {(['Brands', 'Fans'] as const).map((tab) => (
                  <button aria-selected={audience === tab} className={audience === tab ? 'selected' : ''} key={tab} onClick={() => setAudience(tab)} role="tab" type="button">{tab}</button>
                ))}
              </div>}
              <span className="tab-rule" />
              <button className="past-calls-link" onClick={() => setShowPast(!showPast)} type="button">{showPast ? 'Hide past calls' : 'Past calls'} <ChevronRight size={14} /></button>
            </div>

            <section className="request-section">
              <div className="call-section-heading">
                <h2>NEEDS YOUR RESPONSE</h2><span className="count-badge">{visibleRequests.length}</span><i />
                <small>Requests expire if not answered in 48h</small>
              </div>
              {visibleRequests.length ? visibleRequests.map((request) => (
                <article className="request-card" key={request.id}>
                  <div className="request-card-top">
                    <span className={`request-avatar${request.audience === 'Brands' ? ' brand-avatar' : ''}`}>{request.name.charAt(0)}</span>
                    <div className="request-person">
                      <div className="request-name-row"><strong>{request.name}</strong><span className="call-type-chip">{request.type === 'Video' ? <Video size={12} /> : <Phone size={12} />}{request.type} · {request.duration} min</span></div>
                      <small>{request.handle} · {request.firstTime ? 'First-time booking' : 'Booked 2 calls before'}</small>
                    </div>
                    <div className="request-price"><strong>{request.amount}</strong><span><Clock3 size={11} />Respond in {request.deadline}</span></div>
                  </div>
                  <div className="request-meta">
                    <span><CalendarDays size={14} />{request.date} · {request.time}</span>
                    {request.conflict && <span className="request-conflict"><Clock3 size={12} />1 other request for this time · the first request gets priority</span>}
                    <p>“{request.message}”</p>
                  </div>
                  <footer className="request-card-actions">
                    <button className="view-details-link" onClick={() => setSelectedRequest(request)} type="button">View details <ChevronRight size={13} /></button>
                    <span />
                    <button className="decline-button" onClick={() => setDecliningRequest(request)} type="button">Decline</button>
                    <button className="accept-button" onClick={() => acceptRequest(request)} type="button"><Check size={14} />Accept</button>
                  </footer>
                </article>
              )) : <div className="empty-requests"><Check size={19} /><strong>You’re all caught up</strong><p>New {audience.toLowerCase()} call requests will show up here.</p></div>}
            </section>

            <section className="upcoming-section">
              <div className="call-section-heading"><h2>UPCOMING</h2><span className="count-badge">{allUpcoming.length}</span><i /></div>
              <div className="upcoming-call-list">
                {allUpcoming.map((call) => (
                  <article className="upcoming-call-row" key={call.id}>
                    <span className="upcoming-date"><small>{call.day}</small><strong>{call.date}</strong></span>
                    <span className="upcoming-avatar">{call.name.charAt(0)}</span>
                    <div className="upcoming-info"><strong>{call.name}</strong><small>{call.time} · {call.kind} · {call.duration} min · {call.amount}</small></div>
                    {call.id === 'kabir' ? <span className="starts-in-chip"><Clock3 size={12} />Starts in 2h 15m</span> : <button className="details-button" onClick={() => { setNotice(`Call details for ${call.name} are ready.`); setUndoRequest(null) }} type="button">Details</button>}
                    <div className="upcoming-menu-wrap">
                      <button aria-label={`More options for ${call.name}`} className="more-button" onClick={() => setMenuFor(menuFor === call.id ? null : call.id)} type="button"><MoreHorizontal size={19} /></button>
                      {menuFor === call.id && <div className="upcoming-menu">
                        <button onClick={() => { setMenuFor(null); setCancelTarget(call.id) }} type="button">Cancel call</button>
                      </div>}
                    </div>
                  </article>
                ))}
                {showPast && <div className="past-call-row"><span>SEP 28</span><strong>Arjun Verma</strong><small>Video · 30 min · Completed</small><span className="past-call-status">Completed</span></div>}
              </div>
            </section>
          </section>

          <aside className="calls-side-column">
            {summaryStatsVisible && <section className="side-call-stats">
              <article><span><Bell size={15} />Needs your response</span><strong>{requests.length}</strong><small>{requests.filter((request) => request.audience === 'Fans').length} from fans · {requests.filter((request) => request.audience === 'Brands').length} from brands</small></article>
              <article><span><CalendarDays size={15} />Upcoming this week</span><strong>{allUpcoming.length + 2}</strong><small>Next: Today, 4:00 PM</small></article>
              <article className="side-earnings"><span><Wallet size={15} />Earned from calls · Oct</span><strong>₹24,300</strong><small>+18% vs September</small></article>
            </section>}
            {currentCall && <section className="next-call-card">
              <div className="next-call-top"><span>Next call</span><i />{currentCall.id === 'kabir' ? 'in 2h 15m' : `${currentCall.day}, Oct ${currentCall.date}`}</div>
              <div className="next-call-person"><span className="next-call-avatar">{currentCall.name.charAt(0)}</span><span><strong>{currentCall.name}</strong><small>{currentCall.day === 'TODAY' ? 'Today' : `${currentCall.day}, Oct ${currentCall.date}`} · {currentCall.time.split(' – ')[0]} · {currentCall.kind} · {currentCall.duration} min</small></span></div>
              <button className="open-lobby-button" onClick={() => navigate('/booking/calls/lobby', { state: { name: currentCall.name, kind: currentCall.kind, duration: currentCall.duration, time: currentCall.time } })} type="button"><Video size={14} />Open lobby</button>
              <small className="join-hint">Lobby opens 10 minutes before your call.</small>
            </section>}
            <section className="ai-call-banner"><Sparkles size={16} /><span>Your AI agent spoke with 2 brands — Zomato is interested in a collab.</span><button onClick={() => { setAudience('Brands'); setShowAudienceControls(true) }} type="button">View in Brands <ArrowRight size={12} /></button></section>
          </aside>
        </div>

        {notification && !dismissedNotification && (
          <aside aria-label="Call notification" className="call-notification">
            <button aria-label="Dismiss call reminder" className="call-notification-close" onClick={() => setDismissedNotification(true)} type="button"><X size={15} /></button>
            <div className="notification-person"><span className="next-call-avatar">{reminderCall.name.charAt(0)}</span><div><small className={notification === 'live' ? 'live-eyebrow' : ''}>{notification === 'live' ? 'LIVE NOW' : 'STARTS IN 10 MIN'}</small><strong>{notification === 'live' ? `${reminderCall.name.split(' ')[0]} is waiting — your call has started` : `Your call with ${reminderCall.name.split(' ')[0]} is coming up`}</strong><span>{reminderCall.name} · {reminderCall.kind} · {reminderCall.duration} min</span></div></div>
            <div className="notification-actions">
              {notification === 'reminder' ? <button onClick={() => { setDismissedNotification(true); setNotice('We’ll remind you again in 5 minutes.'); setUndoRequest(null) }} type="button">Remind me in 5 min</button> : <button onClick={() => setDismissedNotification(true)} type="button">Dismiss</button>}
              <button className="notification-primary" onClick={() => navigate(notification === 'live' ? '/booking/calls/live' : '/booking/calls/lobby', { state: { name: reminderCall.name, kind: reminderCall.kind, duration: reminderCall.duration, time: reminderCall.time } })} type="button"><Video size={14} />{notification === 'live' ? 'Join now' : 'Open lobby'}</button>
            </div>
          </aside>
        )}

        {selectedRequest && <CallRequestDetailPanel request={selectedRequest} onAccept={() => acceptRequest(selectedRequest)} onClose={() => setSelectedRequest(null)} onDecline={() => { setDecliningRequest(selectedRequest); setSelectedRequest(null) }} />}
        {decliningRequest && <DeclineRequestModal onCancel={() => setDecliningRequest(null)} onConfirm={(reason, message, sendLink) => declineRequest(decliningRequest, reason, message, sendLink)} request={decliningRequest} />}
        {cancelTarget && <div className="call-modal-scrim"><section aria-labelledby="cancel-call-title" aria-modal="true" className="cancel-call-modal" role="dialog">
          <button aria-label="Close cancellation dialog" className="icon-button" onClick={() => setCancelTarget(null)} type="button"><X size={18} /></button>
          <h2 id="cancel-call-title">{cancelTarget === 'all' ? 'Cancel all upcoming calls?' : 'Cancel this call?'}</h2>
          <p>{cancelTarget === 'all' ? 'All upcoming calls will be cancelled and fans will be notified.' : 'The fan will be notified and their payment will be refunded.'}</p>
          <div><button className="cancel-modal-button" onClick={() => setCancelTarget(null)} type="button">Keep call</button><button className="confirm-decline-button" onClick={() => {
            if (cancelTarget === 'all') {
              allUpcoming.forEach((call) => sessionStorage.setItem(`call-upcoming:${call.id}`, 'cancelled'))
              setAcceptedCalls([])
              setCancelledCalls(new Set(allUpcoming.map((call) => call.id)))
              setNotice('Upcoming calls were cancelled and fans will be notified.')
              setCancelTarget(null)
            } else cancelUpcoming(cancelTarget)
          }} type="button">Cancel call</button></div>
        </section></div>}
      </div>
    </BookingShell>
  )
}
