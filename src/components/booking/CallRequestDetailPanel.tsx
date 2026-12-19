import { CalendarDays, Clock3, Video, Wallet, X } from 'lucide-react'

export type CallRequest = {
  id: string
  name: string
  handle: string
  type: 'Video' | 'Voice'
  duration: number
  amount: string
  date: string
  time: string
  deadline: string
  message: string
  firstTime?: boolean
  conflict?: string
  audience: 'Fans' | 'Brands'
}

type CallRequestDetailPanelProps = {
  request: CallRequest
  onClose: () => void
  onAccept: () => void
  onDecline: () => void
}

export function CallRequestDetailPanel({
  request,
  onClose,
  onAccept,
  onDecline,
}: CallRequestDetailPanelProps) {
  return (
    <div className="call-panel-scrim" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <aside aria-labelledby="request-panel-title" aria-modal="true" className="call-detail-panel" role="dialog">
        <header className="call-detail-header">
          <div className="call-detail-avatar">{request.name.charAt(0)}</div>
          <div className="call-detail-person">
            <h2 id="request-panel-title">{request.name}</h2>
            <p>{request.handle} · {request.audience === 'Fans' ? 'Fan since Aug 2026' : 'Brand partner'}</p>
            <div className="call-chip-row">
              <span>{request.firstTime ? 'First-time booking' : 'Returning fan'}</span>
              <span><Clock3 size={12} /> Respond in {request.deadline}</span>
            </div>
          </div>
          <button aria-label="Close request details" className="icon-button" onClick={onClose} type="button"><X size={19} /></button>
        </header>
        <div className="call-panel-divider" />
        <div className="call-detail-list">
          <div className="call-detail-item">
            <span className="detail-icon"><Video size={16} /></span>
            <div><small>Call</small><strong>{request.type} call · {request.duration} min</strong></div>
          </div>
          <div className="call-detail-item">
            <span className="detail-icon"><CalendarDays size={16} /></span>
            <div><small>When</small><strong>{request.date} · {request.time} IST</strong>
              {request.conflict && <small className="conflict-note">{request.conflict}</small>}
            </div>
          </div>
          <div className="call-detail-item">
            <span className="detail-icon"><Wallet size={16} /></span>
            <div><small>Payment</small><strong>{request.amount} paid</strong><small>Held safely until you accept. Refunded to the fan if you decline.</small></div>
          </div>
        </div>
        <section className="request-message">
          <strong>Message from {request.name.split(' ')[0]}</strong>
          <p>“{request.message}”</p>
        </section>
        <div className="call-panel-footer">
          <button className="decline-button" onClick={onDecline} type="button">Decline</button>
          <button className="accept-button" onClick={onAccept} type="button">Accept</button>
        </div>
      </aside>
    </div>
  )
}
