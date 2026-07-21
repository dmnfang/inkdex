import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import './MobileAccount.css'

const MOCK_USER = {
  name: 'Chris Kerr',
  email: 'chris@example.com',
  initials: 'CK',
  plan: 'free',
  universesUsed: 1,
  universesTotal: 1,
  pagesUsed: 18,
  pagesTotal: 20,
}

function getBarClass(used, total) {
  const pct = used / total
  if (pct >= 1) return 'danger'
  if (pct >= 0.8) return 'warning'
  return ''
}

function MobileAccount() {
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div className="mobile-account">

      <div className="mobile-account-section mobile-account-user">
        <div className="mobile-account-avatar">{MOCK_USER.initials}</div>
        <div className="mobile-account-user-info">
          <span className="mobile-account-name">{MOCK_USER.name}</span>
          <span className="mobile-account-email">{MOCK_USER.email}</span>
        </div>
      </div>

      <div className="mobile-account-divider" />

      <div className="mobile-account-section mobile-account-toggle-row">
        <div className="mobile-account-toggle-label">
          {darkMode ? <Moon size={14} strokeWidth={2} /> : <Sun size={14} strokeWidth={2} />}
          Dark Mode
        </div>
        <button
          className={`toggle-switch ${darkMode ? 'on' : ''}`}
          onClick={() => setDarkMode(v => !v)}
        >
          <span className="toggle-switch-thumb" />
        </button>
      </div>

      <div className="mobile-account-divider" />

      <div className="mobile-account-section">
        <div className="mobile-account-plan-row">
          <span className="mobile-account-plan-label">Plan</span>
          <span className="mobile-account-plan-badge">Free</span>
        </div>

        <div className="mobile-account-usage">
          <div className="usage-row">
            <span className="usage-label">Universes</span>
            <span className="usage-numbers">{MOCK_USER.universesUsed} / {MOCK_USER.universesTotal}</span>
          </div>
          <div className="usage-bar">
            <div
              className={`usage-bar-fill ${getBarClass(MOCK_USER.universesUsed, MOCK_USER.universesTotal)}`}
              style={{ width: `${(MOCK_USER.universesUsed / MOCK_USER.universesTotal) * 100}%` }}
            />
          </div>

          <div className="usage-row" style={{ marginTop: '8px' }}>
            <span className="usage-label">Pages</span>
            <span className="usage-numbers">{MOCK_USER.pagesUsed} / {MOCK_USER.pagesTotal}</span>
          </div>
          <div className="usage-bar">
            <div
              className={`usage-bar-fill ${getBarClass(MOCK_USER.pagesUsed, MOCK_USER.pagesTotal)}`}
              style={{ width: `${(MOCK_USER.pagesUsed / MOCK_USER.pagesTotal) * 100}%` }}
            />
          </div>
        </div>

        <button className="mobile-account-upgrade-btn">
          Upgrade to Pro
        </button>
      </div>

      <div className="mobile-account-divider" />

      <div className="mobile-account-section mobile-account-footer">
        <button className="mobile-account-signout-btn">Sign out</button>
        <button className="mobile-account-delete-btn">delete account</button>
      </div>

    </div>
  )
}

export default MobileAccount