import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, Mic, MicOff, PhoneOff, Video, VideoOff, Volume2 } from 'lucide-react'
import { BookingShell } from '../components/BookingShell'

type CallExperiencePageProps = {
  mode: 'lobby' | 'live'
}

export function CallExperiencePage({ mode }: CallExperiencePageProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const locationState = location.state
  const callDetails = typeof locationState === 'object' && locationState !== null ? locationState : {}
  const personName = 'name' in callDetails && typeof callDetails.name === 'string' ? callDetails.name : 'Kabir Singh'
  const callType = 'kind' in callDetails && (callDetails.kind === 'Video' || callDetails.kind === 'Voice') ? callDetails.kind : 'Video'
  const callDuration = 'duration' in callDetails && typeof callDetails.duration === 'number' ? callDetails.duration : 30
  const callTime = 'time' in callDetails && typeof callDetails.time === 'string' ? callDetails.time : '4:00 – 4:30 PM'
  const [micOn, setMicOn] = useState(true)
  const [cameraOn, setCameraOn] = useState(true)
  const isLive = mode === 'live'

  return (
    <BookingShell>
      <main className="call-experience-page">
        <header className="call-experience-header">
          <button className="back-to-calls" onClick={() => navigate('/booking/calls')} type="button"><ArrowLeft size={16} />Back to calls</button>
          <div className={`call-state-pill${isLive ? ' is-live' : ''}`}><i />{isLive ? 'LIVE NOW' : 'YOUR CALL · IN 10 MIN'}</div>
          <span className="call-duration-label">{callType} · {callDuration} min</span>
        </header>
        <section className="call-stage-layout">
          <div className="call-video-stage">
            <div className="call-video-background">
              <div className="call-person-placeholder"><span>{personName.charAt(0)}</span><strong>{personName}</strong></div>
              {!isLive && <div className="preview-self-view"><span>A</span><small>You</small></div>}
              <div className="call-stage-caption"><span>{isLive ? personName : `Waiting for ${personName}…`}</span><small>{isLive ? '00:01' : 'Today · 4:00 PM IST'}</small></div>
              {isLive && <div className="live-subtitle">Your call has started</div>}
            </div>
            <div className="call-toolbar">
              <button aria-pressed={micOn} onClick={() => setMicOn(!micOn)} type="button">{micOn ? <Mic size={18} /> : <MicOff size={18} />}<span>{micOn ? 'Mute' : 'Unmute'}</span></button>
              <button aria-pressed={cameraOn} onClick={() => setCameraOn(!cameraOn)} type="button">{cameraOn ? <Video size={18} /> : <VideoOff size={18} />}<span>{cameraOn ? 'Stop video' : 'Start video'}</span></button>
              <button className="volume-control" type="button"><Volume2 size={18} /><span>Speaker</span></button>
              <button className="leave-call-button" onClick={() => navigate('/booking/calls')} type="button"><PhoneOff size={17} /><span>{isLive ? 'End call' : 'Leave lobby'}</span></button>
            </div>
          </div>
          <aside className="call-session-aside">
            <div className="session-person-avatar">{personName.charAt(0)}</div>
            <span className="session-aside-eyebrow">{isLive ? 'IN THIS CALL' : 'UP NEXT'}</span>
            <h1>{personName}</h1>
            <p>{callType === 'Video' ? 'Video' : 'Voice'} call · {callDuration} minutes</p>
            <div className="session-time-details"><strong>Today, October 5</strong><span>{callTime} IST</span></div>
            <div className="call-privacy-note"><span>🔒</span><p>Your call is private. Recording is off.</p></div>
            {!isLive && <button className="join-call-button" onClick={() => navigate('/booking/calls/live', { state: { name: personName, kind: callType, duration: callDuration, time: callTime } })} type="button"><Video size={16} />Join now</button>}
            {isLive && <div className="call-connected-note"><i />You’re connected</div>}
          </aside>
        </section>
      </main>
    </BookingShell>
  )
}
