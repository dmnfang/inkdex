import { useState, useRef, useEffect } from 'react'
import { ChevronDown, ChevronUp, Check, Cloud, Plus, ArrowLeft, Moon, Sun } from 'lucide-react'
import './Topbar.css'

const MOCK_UNIVERSES = [
  { id: 1, name: 'The Jade Thrall Trilogy', color: '#2B4C7E' },
  { id: 2, name: 'The Pale Meridian', color: '#C8391E' },
  { id: 3, name: 'Weekend Factory Tales', color: '#1C5C2E' },
  { id: 4, name: 'White Marsh Parish', color: '#5C2A6E' },
]

const DOT_COLORS = [
  '#C0392B', '#E74C3C', '#E67E22', '#F39C12',
  '#F1C40F', '#ADBC2A', '#27AE60', '#1ABC9C',
  '#2980B9', '#6C5CE7', '#8E44AD', '#D63174',
]

const SCRIPT_TYPES = ['Issues', 'Chapters', 'Episodes']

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

function Logomark({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="7" cy="7" r="7" fill="#6C5CE7" />
      <rect x="18" y="0" width="14" height="14" rx="2" fill="var(--color-text-primary)" />
      <rect x="0" y="18" width="14" height="14" rx="2" fill="var(--color-text-primary)" />
      <rect x="18" y="18" width="14" height="14" rx="2" fill="var(--color-text-primary)" />
    </svg>
  )
}

function Topbar({ activeUniverse, setActiveUniverse }) {
  const [isOpen, setIsOpen] = useState(false)
  const [showNewForm, setShowNewForm] = useState(false)
  const [newName, setNewName] = useState('')
  const [newColor, setNewColor] = useState(DOT_COLORS[0])
  const [newScriptType, setNewScriptType] = useState('Issues')
  const [saving, setSaving] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const dropdownRef = useRef(null)
  const accountRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false)
        setShowNewForm(false)
      }
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleAddUniverse = () => {
    if (!newName.trim()) return
    const newUniverse = {
      id: Date.now(),
      name: newName.trim(),
      color: newColor,
      scriptType: newScriptType,
    }
    setActiveUniverse(newUniverse)
    setNewName('')
    setNewColor(DOT_COLORS[0])
    setNewScriptType('Issues')
    setShowNewForm(false)
    setIsOpen(false)
  }

  const handleCancel = () => {
    setShowNewForm(false)
    setNewName('')
    setNewColor(DOT_COLORS[0])
    setNewScriptType('Issues')
  }

  const handleSelectUniverse = (universe) => {
    setActiveUniverse(universe)
    setIsOpen(false)
    setShowNewForm(false)
  }

  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="topbar-brand">
          <Logomark size={22} />
          <span className="topbar-wordmark">
            Ink<span className="topbar-wordmark-accent">dex</span>
          </span>
          <div className="topbar-brand-divider" />
        </div>

        <div className="universe-dropdown-wrap" ref={dropdownRef}>
          <div
            className="topbar-universe-dropdown"
            onClick={() => setIsOpen(v => !v)}
          >
            <span
              className="universe-dot"
              style={{ background: activeUniverse?.color || '#CEC9BC' }}
            />
            <span className="universe-name">
              {activeUniverse?.name || 'Select a universe'}
            </span>
            {isOpen
              ? <ChevronUp size={14} strokeWidth={2} />
              : <ChevronDown size={14} strokeWidth={2} />
            }
          </div>

          {isOpen && (
            <div className="universe-dropdown-panel">
              <div className="universe-list">
                {MOCK_UNIVERSES.map(u => (
                  <div
                    key={u.id}
                    className={`universe-option ${activeUniverse?.id === u.id ? 'active' : ''}`}
                    onClick={() => handleSelectUniverse(u)}
                  >
                    <span className="universe-option-dot" style={{ background: u.color }} />
                    <span className="universe-option-name">{u.name}</span>
                  </div>
                ))}
              </div>

              <div className="universe-dropdown-divider" />

              <div className="universe-new-wrap">
                {showNewForm ? (
                  <div className="universe-new-form">
                    <div className="universe-form-field">
                      <label className="universe-form-label">Universe Name</label>
                      <input
                        className="universe-form-input"
                        placeholder="Enter name here..."
                        value={newName}
                        onChange={e => setNewName(e.target.value)}
                        autoFocus
                      />
                    </div>

                    <div className="universe-form-field">
                      <label className="universe-form-label">Dot Color</label>
                      <div className="universe-color-picker">
                        {DOT_COLORS.map(color => (
                          <button
                            key={color}
                            className={`color-dot-btn ${newColor === color ? 'selected' : ''}`}
                            style={{ background: color }}
                            onClick={() => setNewColor(color)}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="universe-form-field">
                      <label className="universe-form-label">Script Type</label>
                      <div className="universe-script-types">
                        {SCRIPT_TYPES.map(type => (
                          <label key={type} className="script-type-option">
                            <input
                              type="radio"
                              name="scriptType"
                              value={type}
                              checked={newScriptType === type}
                              onChange={() => setNewScriptType(type)}
                            />
                            {type}
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="universe-form-actions">
                      <button className="universe-add-btn" onClick={handleAddUniverse}>
                        <Plus size={14} strokeWidth={2.5} /> Add Universe
                      </button>
                      <button className="universe-cancel-btn" onClick={handleCancel}>
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    className="universe-new-btn"
                    onClick={() => setShowNewForm(true)}
                  >
                    <Plus size={14} strokeWidth={2.5} /> New Universe
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {!activeUniverse && (
          <div className="universe-start-hint">
            <ArrowLeft size={14} strokeWidth={2.5} /> Start here!
          </div>
        )}
      </div>

      <div className="topbar-right">
        <span className="topbar-saving">
          {saving ? <Cloud size={14} strokeWidth={2} /> : <Check size={14} strokeWidth={2} />}
          {saving ? 'Saving...' : 'Saved'}
        </span>

        <div className="account-wrap" ref={accountRef}>
          <div
            className="topbar-avatar"
            onClick={() => setAccountOpen(v => !v)}
          >
            {MOCK_USER.initials}
          </div>

          {accountOpen && (
            <div className="account-panel">

              <div className="account-section account-user">
                <div className="account-avatar-lg">{MOCK_USER.initials}</div>
                <div className="account-user-info">
                  <span className="account-name">{MOCK_USER.name}</span>
                  <span className="account-email">{MOCK_USER.email}</span>
                </div>
              </div>

              <div className="account-divider" />

              <div className="account-section account-toggle-row">
                <div className="account-toggle-label">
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

              <div className="account-divider" />

              <div className="account-section">
                <div className="account-plan-row">
                  <span className="account-plan-label">Plan</span>
                  <span className="account-plan-badge">Free</span>
                </div>

                <div className="account-usage">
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

                <button className="account-upgrade-btn">
                  Upgrade to Pro
                </button>
              </div>

              <div className="account-divider" />

              <div className="account-section account-footer">
                <button className="account-signout-btn">Sign out</button>
                <button className="account-delete-btn">delete account</button>
              </div>

            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Topbar