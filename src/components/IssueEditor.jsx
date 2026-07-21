import { useState, useEffect } from 'react'
import { Plus, ChevronLeft, Trash2 } from 'lucide-react'
import './IssueEditor.css'
import PanelCard from './PanelCard'

function IssueEditor({ issue, onTitleChange, onPagesChange, onDeleteIssue }) {
  const [activePage, setActivePage] = useState(null)
  const [pages, setPages] = useState(
    Array.from({ length: issue.pages || 1 }, (_, i) => ({ id: i + 1, number: i + 1, panels: [] }))
  )
  const [title, setTitle] = useState(issue.title)

  useEffect(() => {
    setTitle(issue.title)
    setActivePage(null)
    setPages(Array.from({ length: issue.pages || 1 }, (_, i) => ({ id: i + 1, number: i + 1, panels: [] })))
  }, [issue.id])

  const addPage = () => {
    const newPage = { id: Date.now(), number: pages.length + 1, panels: [] }
    setPages(prev => [...prev, newPage])
    onPagesChange(pages.length + 1)
  }

  const addPanel = () => {
    setPages(prev => prev.map(p =>
      p.id === activePage.id
        ? { ...p, panels: [...p.panels, { id: Date.now() }] }
        : p
    ))
    setActivePage(prev => ({ ...prev, panels: [...prev.panels, { id: Date.now() }] }))
  }

  const deletePanel = (panelId) => {
    setPages(prev => prev.map(p =>
      p.id === activePage.id
        ? { ...p, panels: p.panels.filter(pan => pan.id !== panelId) }
        : p
    ))
    setActivePage(prev => ({ ...prev, panels: prev.panels.filter(pan => pan.id !== panelId) }))
  }

  // ── PAGE EDITOR VIEW ──
  if (activePage) {
    const currentPanels = pages.find(p => p.id === activePage.id)?.panels || []

    return (
      <div className="issue-editor">
        <div className="issue-bar">
          <div className="issue-bar-left">
            <button className="world-back-btn" onClick={() => setActivePage(null)}>
              <ChevronLeft size={16} strokeWidth={2.5} />
            </button>
            <span className="issue-bar-num">Page {activePage.number}</span>
            <span className="bar-dot" />
            <span className="issue-bar-title">Panel count: {currentPanels.length}</span>
          </div>
          <div className="issue-bar-right">
            <button className="editor-btn primary" onClick={addPanel}>
              <Plus size={12} strokeWidth={2.5} /> Panel
            </button>
          </div>
        </div>

        <div className="doc-body">
          {currentPanels.length === 0 ? (
            <p className="doc-empty">
              Click <strong>+ Panel</strong> to add your first panel to this page!
            </p>
          ) : (
            currentPanels.map((panel, index) => (
              <PanelCard key={panel.id} number={index + 1} />
            ))
          )}
        </div>
      </div>
    )
  }

  // ── PAGES GRID VIEW ──
  return (
    <div className="issue-editor">
      <div className="issue-bar">
        <div className="issue-bar-left">
          <span className="issue-bar-num">Issue #{issue.number}</span>
          <span className="bar-dot" />
          <div className="issue-title-input-wrap">
            <span className="issue-title-sizer">{title || ' '}</span>
            <input
              className="issue-bar-title-input"
              value={title}
              onChange={e => {
                setTitle(e.target.value)
                onTitleChange(e.target.value)
              }}
            />
          </div>
        </div>
        <div className="issue-bar-right">
          <button className="editor-btn" onClick={onDeleteIssue}>
            <Trash2 size={12} strokeWidth={2} /> Delete Issue
          </button>
          <button className="editor-btn primary" onClick={addPage}>
            <Plus size={12} strokeWidth={2.5} /> Page
          </button>
        </div>
      </div>

      <div className="doc-body">
        <div className="pages-grid">
          {pages.map(page => (
            <div
              key={page.id}
              className="page-card"
              onClick={() => setActivePage(page)}
            >
              <span className="page-card-title">Page {page.number}</span>
              <span className="page-card-count">{page.panels.length} Panels</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default IssueEditor
