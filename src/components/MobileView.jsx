import { useState } from 'react'
import { Plus, ChevronLeft, MoreHorizontal } from 'lucide-react'
import PanelCard from './PanelCard'
import './MobileView.css'

// ── SCRIPT ──────────────────────────────────────────────

function ScriptView({ issues, onAddIssue, onDeleteIssue, onUpdateIssueTitle, onUpdateIssuePages }) {
  const [level, setLevel] = useState(1)
  const [activeIssue, setActiveIssue] = useState(null)
  const [activePage, setActivePage] = useState(null)
  const [pagesPanels, setPagesPanels] = useState({})
  const [showMenu, setShowMenu] = useState(false)

  const goToIssue = (issue) => { setActiveIssue(issue); setLevel(2) }
  const goToPage = (page) => { setActivePage(page); setLevel(3) }
  const goBack = () => {
    if (level === 3) { setActivePage(null); setLevel(2) }
    else if (level === 2) { setActiveIssue(null); setLevel(1); setShowMenu(false) }
  }

  const addPanel = () => {
    const key = activePage.id
    setPagesPanels(prev => ({ ...prev, [key]: [...(prev[key] || []), { id: Date.now() }] }))
  }

  const deletePanel = (panelId) => {
    const key = activePage.id
    setPagesPanels(prev => ({ ...prev, [key]: prev[key].filter(p => p.id !== panelId) }))
  }

  const currentPanels = activePage ? (pagesPanels[activePage.id] || []) : []
  const issuePages = activeIssue
    ? Array.from({ length: activeIssue.pages || 1 }, (_, i) => ({ id: i + 1, number: i + 1 }))
    : []

  // Level 1 — Issues
  if (level === 1) return (
    <div className="mobile-view">
      <div className="mobile-topbar">
        <div className="mobile-topbar-left">
          <span className="mobile-topbar-title">Issues</span>
          <span className="mobile-topbar-count">{issues.length}</span>
        </div>
        <button className="mobile-topbar-btn primary" onClick={onAddIssue}>
          <Plus size={14} strokeWidth={2.5} /> New Issue
        </button>
      </div>
      <div className="mobile-content">
        {issues.map(issue => (
          <div key={issue.id} className="mobile-card" onClick={() => goToIssue(issue)}>
            <div className="mobile-card-left">
              <span className={`mobile-pip pip-${issue.status}`} />
              <div className="mobile-card-info">
                <span className="mobile-card-title">Issue #{issue.number}</span>
                <span className="mobile-card-sub">{issue.title}</span>
              </div>
            </div>
            <div className="mobile-card-right">
              <span className="mobile-card-meta">{issue.pages} pages</span>
              <ChevronLeft size={16} strokeWidth={2} className="mobile-chevron" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  // Level 2 — Pages
  if (level === 2 && activeIssue) return (
    <div className="mobile-view">
      <div className="mobile-topbar">
        <div className="mobile-topbar-left">
          <button className="mobile-back-btn" onClick={goBack}>
            <ChevronLeft size={18} strokeWidth={2.5} />
          </button>
          <div className="mobile-topbar-title-wrap">
            <span className="mobile-topbar-label">Issue #{activeIssue.number}</span>
            <input
              className="mobile-topbar-input"
              value={activeIssue.title}
              onChange={e => {
                const updated = { ...activeIssue, title: e.target.value }
                setActiveIssue(updated)
                onUpdateIssueTitle(activeIssue.id, e.target.value)
              }}
            />
          </div>
        </div>
        <div className="mobile-topbar-right">
          <div className="mobile-menu-wrap">
            <button className="mobile-topbar-btn" onClick={() => setShowMenu(v => !v)}>
              <MoreHorizontal size={16} strokeWidth={2} />
            </button>
            {showMenu && (
              <div className="mobile-menu-dropdown">
                <button className="mobile-menu-item delete" onClick={() => {
                  setShowMenu(false)
                  onDeleteIssue(activeIssue.id)
                  goBack()
                }}>
                  Delete Issue
                </button>
              </div>
            )}
          </div>
          <button className="mobile-topbar-btn primary" onClick={() => {
            const newPages = (activeIssue.pages || 0) + 1
            const updated = { ...activeIssue, pages: newPages }
            setActiveIssue(updated)
            onUpdateIssuePages(activeIssue.id, newPages)
          }}>
            <Plus size={14} strokeWidth={2.5} /> Page
          </button>
        </div>
      </div>
      <div className="mobile-content">
        <div className="mobile-pages-grid">
          {issuePages.map(page => (
            <div key={page.id} className="mobile-page-card" onClick={() => goToPage(page)}>
              <span className="mobile-page-title">Page {page.number}</span>
              <span className="mobile-page-count">{(pagesPanels[page.id] || []).length} Panels</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  // Level 3 — Panels
  if (level === 3 && activePage) return (
    <div className="mobile-view">
      <div className="mobile-topbar">
        <div className="mobile-topbar-left">
          <button className="mobile-back-btn" onClick={goBack}>
            <ChevronLeft size={18} strokeWidth={2.5} />
          </button>
          <div className="mobile-topbar-title-wrap">
            <span className="mobile-topbar-title">Page {activePage.number}</span>
            <span className="mobile-topbar-sub">Panel count: <strong>{currentPanels.length}</strong></span>
          </div>
        </div>
        <button className="mobile-topbar-btn primary" onClick={addPanel}>
          <Plus size={14} strokeWidth={2.5} /> Panel
        </button>
      </div>
      <div className="mobile-content">
        {currentPanels.length === 0 ? (
          <p className="mobile-empty">Tap <strong>+ Panel</strong> to add your first panel.</p>
        ) : (
          currentPanels.map((panel, index) => (
            <PanelCard key={panel.id} number={index + 1} onDelete={() => deletePanel(panel.id)} />
          ))
        )}
      </div>
    </div>
  )

  return null
}

// ── WORLD ────────────────────────────────────────────────

const MOCK_ENTRIES = {
  1: [
    { id: 1, name: 'Mira Calloway', blurb: 'A brief blurb about this entry.' },
    { id: 2, name: 'Oren Vash', blurb: 'A brief blurb about this entry.' },
    { id: 3, name: 'The Warden', blurb: 'A brief blurb about this entry.' },
  ],
  2: [
    { id: 4, name: 'Hallow Marshes', blurb: 'A brief blurb about this entry.' },
    { id: 5, name: 'Plains of Skareth', blurb: 'A brief blurb about this entry.' },
  ],
  3: [], 4: [], 5: [],
}

function WorldMobileView({ categories, onAddCategory, onDeleteCategory, onUpdateCategoryName, onConfirm }) {
  const [level, setLevel] = useState(1)
  const [activeCategory, setActiveCategory] = useState(null)
  const [activeEntry, setActiveEntry] = useState(null)
  const [allEntries, setAllEntries] = useState(MOCK_ENTRIES)
  const [entryName, setEntryName] = useState('')
  const [entryBlurb, setEntryBlurb] = useState('')
  const [catName, setCatName] = useState('')
  const [infoTab, setInfoTab] = useState('information')
  const [showMenu, setShowMenu] = useState(false)
  const [sections, setSections] = useState([{ id: 1, title: 'Overview', content: '' }])

  const goToCategory = (cat) => { setActiveCategory(cat); setCatName(cat.name); setLevel(2) }
  const goToEntry = (entry) => {
    setActiveEntry(entry)
    setEntryName(entry.name)
    setEntryBlurb(entry.blurb)
    setSections([{ id: 1, title: 'Overview', content: '' }])
    setInfoTab('information')
    setLevel(3)
  }
  const goBack = () => {
    if (level === 3) { setActiveEntry(null); setLevel(2); setShowMenu(false) }
    else if (level === 2) { setActiveCategory(null); setLevel(1); setShowMenu(false) }
  }

  const addEntry = () => {
    const newEntry = { id: Date.now(), name: 'New Entry', blurb: 'A brief blurb about this entry.' }
    setAllEntries(prev => ({ ...prev, [activeCategory.id]: [...(prev[activeCategory.id] || []), newEntry] }))
    goToEntry(newEntry)
  }

  const entries = activeCategory ? (allEntries[activeCategory.id] || []) : []

  // Level 1 — Categories
  if (level === 1) return (
    <div className="mobile-view">
      <div className="mobile-topbar">
        <div className="mobile-topbar-left">
          <span className="mobile-topbar-title">Categories</span>
          <span className="mobile-topbar-count">{categories.length}</span>
        </div>
        <button className="mobile-topbar-btn primary" onClick={onAddCategory}>
          <Plus size={14} strokeWidth={2.5} /> New
        </button>
      </div>
      <div className="mobile-content">
        {categories.map(cat => (
          <div key={cat.id} className="mobile-card" onClick={() => goToCategory(cat)}>
            <div className="mobile-card-left">
              <span className="mobile-cat-dot" style={{ background: cat.color }} />
              <span className="mobile-card-title">{cat.name}</span>
            </div>
            <div className="mobile-card-right">
              <span className="mobile-count-badge">{cat.count}</span>
              <ChevronLeft size={16} strokeWidth={2} className="mobile-chevron" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  // Level 2 — Entries
  if (level === 2 && activeCategory) return (
    <div className="mobile-view">
      <div className="mobile-topbar">
        <div className="mobile-topbar-left">
          <button className="mobile-back-btn" onClick={goBack}>
            <ChevronLeft size={18} strokeWidth={2.5} />
          </button>
          <input
            className="mobile-topbar-input bold"
            value={catName}
            onChange={e => {
              setCatName(e.target.value)
              onUpdateCategoryName(activeCategory.id, e.target.value)
            }}
          />
        </div>
        <div className="mobile-topbar-right">
          <div className="mobile-menu-wrap">
            <button className="mobile-topbar-btn" onClick={() => setShowMenu(v => !v)}>
              <MoreHorizontal size={16} strokeWidth={2} />
            </button>
            {showMenu && (
              <div className="mobile-menu-dropdown">
                <button className="mobile-menu-item delete" onClick={() => {
                  setShowMenu(false)
                  onDeleteCategory(activeCategory.id)
                  goBack()
                }}>
                  Delete Category
                </button>
              </div>
            )}
          </div>
          <button className="mobile-topbar-btn primary" onClick={addEntry}>
            <Plus size={14} strokeWidth={2.5} /> Entry
          </button>
        </div>
      </div>
      <div className="mobile-content">
        {entries.length === 0 ? (
          <p className="mobile-empty">Tap <strong>+ Entry</strong> to add your first entry.</p>
        ) : (
          entries.map(entry => (
            <div key={entry.id} className="mobile-card" onClick={() => goToEntry(entry)}>
              <div className="mobile-card-left">
                <div className="mobile-card-info">
                  <span className="mobile-card-title">{entry.name}</span>
                  <span className="mobile-card-sub">{entry.blurb}</span>
                </div>
              </div>
              <ChevronLeft size={16} strokeWidth={2} className="mobile-chevron" />
            </div>
          ))
        )}
      </div>
    </div>
  )

  // Level 3 — Entry detail
  if (level === 3 && activeEntry) return (
    <div className="mobile-view">
      <div className="mobile-topbar">
        <div className="mobile-topbar-left">
          <button className="mobile-back-btn" onClick={goBack}>
            <ChevronLeft size={18} strokeWidth={2.5} />
          </button>
          <div className="mobile-topbar-title-wrap" style={{ flex: 1, minWidth: 0 }}>
            <input
              className="mobile-topbar-input bold"
              value={entryName}
              onChange={e => setEntryName(e.target.value)}
            />
            <input
              className="mobile-topbar-input muted"
              value={entryBlurb}
              onChange={e => setEntryBlurb(e.target.value)}
              placeholder="A brief blurb..."
            />
          </div>
        </div>
        <div className="mobile-menu-wrap">
          <button className="mobile-topbar-btn" onClick={() => setShowMenu(v => !v)}>
            <MoreHorizontal size={16} strokeWidth={2} />
          </button>
          {showMenu && (
            <div className="mobile-menu-dropdown">
              <button className="mobile-menu-item delete" onClick={() => {
                setShowMenu(false)
                setAllEntries(prev => ({
                  ...prev,
                  [activeCategory.id]: prev[activeCategory.id].filter(e => e.id !== activeEntry.id)
                }))
                goBack()
              }}>
                Delete Entry
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Info / Connected toggle */}
      <div className="mobile-info-toggle">
        <button
          className={`mobile-info-tab ${infoTab === 'information' ? 'active' : ''}`}
          onClick={() => setInfoTab('information')}
        >
          Information
        </button>
        <button
          className={`mobile-info-tab ${infoTab === 'connected' ? 'active' : ''}`}
          onClick={() => setInfoTab('connected')}
        >
          Connected Pages
        </button>
      </div>

      <div className="mobile-content">
        {infoTab === 'information' ? (
          sections.map(section => (
            <div key={section.id} className="mobile-section">
              <input
                className="mobile-section-title"
                value={section.title}
                onChange={e => setSections(prev => prev.map(s => s.id === section.id ? { ...s, title: e.target.value } : s))}
              />
              <textarea
                className="mobile-section-content"
                placeholder="Add information..."
                value={section.content}
                onChange={e => {
                  setSections(prev => prev.map(s => s.id === section.id ? { ...s, content: e.target.value } : s))
                  e.target.style.height = 'auto'
                  e.target.style.height = e.target.scrollHeight + 'px'
                }}
                rows={3}
              />
            </div>
          ))
        ) : (
          <p className="mobile-empty">No connected pages yet.</p>
        )}
      </div>
    </div>
  )

  return null
}

// ── MAIN EXPORT ──────────────────────────────────────────

function MobileView({ tab, issues, categories, onAddIssue, onDeleteIssue, onUpdateIssueTitle, onUpdateIssuePages, onAddCategory, onDeleteCategory, onUpdateCategoryName, onConfirm }) {
  if (tab === 'world') {
    return (
      <WorldMobileView
        categories={categories}
        onAddCategory={onAddCategory}
        onDeleteCategory={onDeleteCategory}
        onUpdateCategoryName={onUpdateCategoryName}
        onConfirm={onConfirm}
      />
    )
  }

  return (
    <ScriptView
      issues={issues}
      onAddIssue={onAddIssue}
      onDeleteIssue={onDeleteIssue}
      onUpdateIssueTitle={onUpdateIssueTitle}
      onUpdateIssuePages={onUpdateIssuePages}
    />
  )
}

export default MobileView