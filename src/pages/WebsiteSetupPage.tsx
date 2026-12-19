import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Link2, LockKeyhole, Sparkles } from 'lucide-react'
import { WebsiteBuilderPreview } from '../components/WebsiteBuilderPreview'
import { useProfilePhoto } from '../contexts/ProfilePhotoContext'

const colors = [
  { name: 'Purple', value: '#6844f5' },
  { name: 'Charcoal', value: '#18171d' },
  { name: 'Orange', value: '#f05a2a' },
  { name: 'Red', value: '#de3f36' },
]

const fonts = [
  { name: 'Geist', family: '"Geist", sans-serif' },
  { name: 'Figtree', family: '"Figtree", sans-serif' },
  { name: 'DM Sans', family: '"DM Sans", sans-serif' },
  { name: 'Urbanist', family: '"Urbanist", sans-serif' },
]

export function WebsiteSetupPage() {
  const navigate = useNavigate()
  const { photo } = useProfilePhoto()
  const [name] = useState(sessionStorage.getItem('creatorName') || 'Maya Chen')
  const [username] = useState(sessionStorage.getItem('creatorUsername') || 'aanya')
  const [accent, setAccent] = useState(colors[0].value)
  const [fontFamily, setFontFamily] = useState(fonts[0].family)

  function completeSetup() {
    sessionStorage.setItem('websiteAccent', accent)
    sessionStorage.setItem('websiteFont', fontFamily)
    navigate('/booking')
  }

  return (
    <main className="website-builder-page">
      <header className="website-builder-heading">
        <h1>Here&apos;s your website</h1>
        <p>Preview and customize the look — you can always change this later.</p>
      </header>

      <div className="website-builder-layout">
        <WebsiteBuilderPreview
          accent={accent}
          fontFamily={fontFamily}
          name={name}
          photo={photo}
          username={username}
        />
        <aside className="website-builder-sidebar">
          <section aria-labelledby="theme-panel-title" className="theme-panel">
            <h2 id="theme-panel-title">Make it yours</h2>
            <p>Pick a look for your site. You can change this anytime.</p>

            <fieldset className="theme-color-fieldset">
              <legend>Color</legend>
              <div className="theme-color-options">
                {colors.map((color) => (
                  <button
                    aria-label={color.name}
                    aria-pressed={accent === color.value}
                    className={accent === color.value ? 'selected' : ''}
                    key={color.name}
                    onClick={() => setAccent(color.value)}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                    type="button"
                  />
                ))}
              </div>
            </fieldset>

            <fieldset className="theme-font-fieldset">
              <legend>Font</legend>
              <div className="theme-font-options">
                {fonts.map((font) => (
                  <button
                    aria-pressed={fontFamily === font.family}
                    className={fontFamily === font.family ? 'selected' : ''}
                    key={font.name}
                    onClick={() => setFontFamily(font.family)}
                    style={{ fontFamily: font.family }}
                    type="button"
                  >
                    <span>Aa</span><strong>{font.name}</strong>
                    {fontFamily === font.family && <Check aria-hidden="true" size={14} />}
                  </button>
                ))}
              </div>
            </fieldset>
          </section>

          <section aria-label="Creator website features" className="website-feature-panel">
            <p><LockKeyhole size={15} />Post exclusive content for your subscribers</p>
            <p><Sparkles size={15} />Sell memberships &amp; one-off unlocks</p>
            <p><Link2 size={15} />Replace every other bio link with this one</p>
          </section>
        </aside>
      </div>

      <footer className="website-builder-actions">
        <button className="complete-website-button" onClick={completeSetup} type="button">Complete Building the Website</button>
        <button className="skip-dashboard-button" onClick={() => navigate('/booking')} type="button">Skip to Dashboard</button>
      </footer>
    </main>
  )
}
