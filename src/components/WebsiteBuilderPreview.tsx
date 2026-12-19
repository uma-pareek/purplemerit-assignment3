import type { CSSProperties } from 'react'

type WebsiteBuilderPreviewProps = {
  name: string
  username: string
  photo: string
  accent: string
  fontFamily: string
}

export function WebsiteBuilderPreview({
  name,
  username,
  photo,
  accent,
  fontFamily,
}: WebsiteBuilderPreviewProps) {
  const previewStyle = {
    '--builder-accent': accent,
    '--builder-font': fontFamily,
  } as CSSProperties

  return (
    <section aria-label="Website preview" className="website-preview-panel" style={previewStyle}>
      <div className="browser-chrome">
        <div aria-hidden="true" className="browser-controls"><i /><i /><i /></div>
        <span>creators.app/{username}</span>
      </div>
      <div className="creator-site-preview">
        <header className="creator-preview-header">
          <strong>{name}</strong>
          <nav aria-label="Preview navigation"><span>Home</span><span>Exclusive</span></nav>
          <div><button type="button">Log in</button><button className="preview-join-button" type="button">Join</button></div>
        </header>
        <div className="creator-preview-layout">
          <aside className="creator-profile-column">
            <div className="creator-cover-photo"><span>Yoga &amp; everyday life</span></div>
            <section className="creator-profile-summary">
              <span className={`creator-preview-avatar${photo ? ' has-photo' : ''}`}>
                {photo ? <img alt="" src={photo} /> : name.charAt(0).toUpperCase()}
              </span>
              <strong>{name}</strong>
              <small>@{username}</small>
              <button className="preview-connect-button" type="button">Send Enquiry</button>
              <button type="button">Connect</button>
            </section>
            <section className="creator-highlights">
              <strong>Highlights</strong>
              <div><i /><i /><i /><i /></div>
              <small>Posts · Tips · Q&amp;A</small>
            </section>
          </aside>
          <div className="creator-content-column">
            <nav aria-label="Creator content filters" className="creator-content-tabs">
              <span className="active">All</span><span>Members Only</span><span>Public</span>
            </nav>
            <div className="creator-preview-columns">
              <section className="creator-post-feed">
                <strong className="creator-feed-heading">Recent</strong>
                <article className="creator-post-card">
                  <small>1h ago · Pinned</small>
                  <div className="creator-post-images"><div /><div /><div /><div /></div>
                  <p>Sunday market haul + what’s in my studio bag this week</p>
                </article>
                <article className="creator-post-card text-post">
                  <small>2h ago</small>
                  <p>Three things I wish someone told me before my first year of teaching yoga: rest is a practice, progress takes time, and consistency beats perfection.</p>
                </article>
                <article className="creator-post-card">
                  <small>5h ago</small>
                  <div className="creator-post-image-wide" />
                  <p>Studio shoot</p>
                </article>
              </section>
              <aside className="creator-preview-sidebar">
                <article className="creator-live-card">
                  <span>LIVE Q&amp;A</span>
                  <strong>Building a 60-minute morning routine</strong>
                  <button type="button">Set Reminder</button>
                </article>
                <article className="creator-subscription-card">
                  <strong>Subscriptions</strong>
                  <small>Community · ₹19/mo</small>
                  <button type="button">Subscribe</button>
                </article>
                <article className="creator-subscription-card">
                  <strong>Inner Circle</strong>
                  <small>Exclusive content · ₹99</small>
                  <button type="button">Unlock</button>
                </article>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
