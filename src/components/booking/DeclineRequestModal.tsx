import { useState } from 'react'
import { Wallet, X } from 'lucide-react'
import type { CallRequest } from './CallRequestDetailPanel'

const reasons = ['I’m not available then', 'Not something I offer', 'Fully booked this week', 'Other']

type DeclineRequestModalProps = {
  request: CallRequest
  onCancel: () => void
  onConfirm: (reason: string, message: string, sendLink: boolean) => void
}

export function DeclineRequestModal({ request, onCancel, onConfirm }: DeclineRequestModalProps) {
  const [reason, setReason] = useState('')
  const [message, setMessage] = useState('')
  const [sendLink, setSendLink] = useState(true)

  return (
    <div className="call-modal-scrim" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onCancel()
    }}>
      <section aria-labelledby="decline-title" aria-modal="true" className="decline-request-modal" role="dialog">
        <header className="decline-modal-header">
          <div>
            <h2 id="decline-title">Decline {request.name.split(' ')[0]}’s request?</h2>
            <p>{request.date} · {request.time} · {request.type} · {request.duration} min · {request.amount}</p>
          </div>
          <button aria-label="Close decline dialog" className="icon-button" onClick={onCancel} type="button"><X size={18} /></button>
        </header>
        <fieldset className="decline-reasons">
          <legend>Reason</legend>
          <div>
            {reasons.map((item) => (
              <button
                aria-pressed={reason === item}
                className={reason === item ? 'selected' : ''}
                key={item}
                onClick={() => setReason(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="decline-message">
          <span>Message for {request.name.split(' ')[0]} <small>(optional)</small></span>
          <small>{request.name.split(' ')[0]} will see this. A short note on why you’re declining can help.</small>
          <textarea maxLength={300} onChange={(event) => setMessage(event.target.value)} placeholder="e.g. “So sorry, I’m travelling that day…”" rows={3} value={message} />
          <small className="decline-character-count">{message.length} / 300</small>
        </label>
        <label className="booking-link-checkbox">
          <input checked={sendLink} onChange={(event) => setSendLink(event.target.checked)} type="checkbox" />
          <span><strong>Send my booking link so {request.name.split(' ')[0]} can pick another time</strong><small>They’ll see your open times for the next few weeks.</small></span>
        </label>
        <div className="refund-note"><Wallet size={15} /><span>{request.name.split(' ')[0]} gets their {request.amount} back automatically.</span></div>
        <footer className="decline-modal-actions">
          <button className="cancel-modal-button" onClick={onCancel} type="button">Cancel</button>
          <button className="confirm-decline-button" onClick={() => onConfirm(reason, message, sendLink)} type="button">Decline request</button>
        </footer>
      </section>
    </div>
  )
}
