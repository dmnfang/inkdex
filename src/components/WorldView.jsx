import { useState, useEffect } from 'react'
import { ChevronRight, ChevronLeft, Plus, Trash2 } from 'lucide-react'
import './WorldView.css'

const MOCK_ENTRIES = {
  1: [
    { id: 1, name: 'Mira Calloway', blurb: 'A brief blurb about this entry.', connections: 3 },
    { id: 2, name: 'Oren Vash', blurb: 'A brief blurb about this entry.', connections: 3 },
    { id: 3, name: 'The Warden', blurb: 'A brief blurb about this entry.', connections: 3 },
  ],
  2: [
    { id: 4, name: 'Hallow Marshes', blurb: 'A brief blurb about this entry.', connections: 3 },
    { id: 5, name: 'Plains of Skareth', blurb: 'A brief blurb about this entry.', connections: 3 },
    { id: 6, name: 'Sneering Hills', blurb: 'A brief blurb about this entry.', connections: 3 },
  ],
  3: [], 4: [], 5: [],
}

const MOCK_CONNECTED = [
  { id: 1, name: 'Oren Vash', color: '#2B4C7E' },
  { id: 2, name: 'Meridian Flats', color: '#C8391E' },
  { id: 3, name: 'Vale Compact', color: '#7B4E2D' },
]

function WorldView({ activeCategory, onCategoryNameChange, onDeleteCategory, onConfirm }) {
  const [activeEntry, setActiveEntry] = useState(null)
  const [sections, setSections] = useState([{ id: 1, title: 'Overview', content: '' }])
  const [catName, setCatName] = useState(activeCategory?.name || '')
  const [entryName, setEntryName] = useState('')
  const [entryBlurb, setEntryBlurb] = useState('')
  const [allEntries, setAllEntries] = useState(MOCK_ENTRIES)

  const entries = allEntries[activeCategory?.id] || []

  useEffect(() => {
    setCatName(activeCategory?.name || '')
    setActiveEntry(null)
  }, [activeCategory?.id])

  const addSection = () => {
    setSections(prev => [...prev, { id: Date.now(), title: 'New Section', content: '' }])
  }

  const updateSection = (id, field, value) => {
    setSections(prev => prev.map(s => s.id === id ? { ...s, [field]: value } : s))
  }

  const handleDeleteSection = (id) => {
    const section = sections.find(s => s.id === id)
    if (!section) return
    if (!section.content || section.content.trim() === '') {
      setSections(prev => prev.filter(s => s.id !== id))
      return
    }
    onConfirm({
      title: `Delete "${section.title}"?`,
      message: `This section has content. Are you sure you want to delete it? This cannot be undone.`,
      onConfirm: () => setSections(prev => prev.filter(s => s.id !== id))
    })
  }

  const handleSelectEntry = (entry) => {
    setActiveEntry(entry)
    setEntryName(entry.name)
    setEntryBlurb(entry.blurb)
    setSections([{ id: 1, title: 'Overview', content: '' }])
  }

  const addEntry = () => {
    const newEntry = {
      id: Date.now(),
      name: 'New Entry',
      blurb: 'A brief blurb about this entry.',
      connections: 0,
    }
    setAllEntries(prev => ({
      ...prev,
      [activeCategory?.id]: [...(prev[activeCategory?.id] || []), newEntry]
    }))
    handleSelectEntry(newEntry)
  }

  const handleDeleteEntry = () => {
    const hasContent = sections.some(s => s.content && s.content.trim() !== '')
    if (!hasContent && entryName === 'New Entry') {
      setAllEntries(prev => ({
        ...prev,
        [activeCategory?.id]: (prev[activeCategory?.id] || []).filter(e => e.id !== activeEntry.id)
      }))
      setActiveEntry(null)
      return
    }
    onConfirm({
      title: `Delete "${entryName}"?`,
      message: `This entry has ${sections.length} section${sections.length !== 1 ? 's' : ''}. Are you sure you want to delete it? This cannot be undone.`,
      onConfirm: () => {
        setAllEntries(prev => ({
          ...prev,
          [activeCategory?.id]: (prev[activeCategory?.id] || []).filter(e => e.id !== activeEntry.id)
        }))
        setActiveEntry(null)
      }
    })
  }

  if (activeEntry) {
    return (
      <div className="world-view">
        <div className="world-title-bar">
          <div className="world-title-bar-left">
            <button className="world-back-btn" onClick={() => setActiveEntry(null)}>
              <ChevronLeft size={16} strokeWidth={2.5} />
            </button>

            <div className="world-title-input-wrap">
              <span className="world-title-sizer world-title-entry">{entryName || ' '}</span>
              <input
                className="world-title-input world-title-entry"
                value={entryName}
                onChange={e => setEntryName(e.target.value)}
              />
            </div>

            <span className="world-bar-dot" />

            <div className="world-title-input-wrap" style={{ flex: 1 }}>
              <span className="world-title-sizer world-title-blurb">{entryBlurb || 'A brief blurb...'}</span>
              <input
                className="world-title-input world-title-blurb"
                value={entryBlurb}
                onChange={e => setEntryBlurb(e.target.value)}
                placeholder="A brief blurb..."
              />
            </div>
          </div>
          <button className="world-btn" onClick={handleDeleteEntry}>
            <Trash2 size={12} strokeWidth={2} /> Delete Entry
          </button>
        </div>

        <div className="entry-detail-body">
          <div className="entry-info-panel">
            <div className="entry-info-header">
              <span className="entry-info-title">Information</span>
              <button className="world-btn" onClick={addSection}>
                <Plus size={12} strokeWidth={2.5} /> Section
              </button>
            </div>
            <div className="entry-sections">
              {sections.map(section => (
                <div key={section.id} className="entry-section">
                  <div className="section-header">
                    <input
                      className="section-title-input"
                      value={section.title}
                      onChange={e => updateSection(section.id, 'title', e.target.value)}
                    />
                    <button
                      className="section-delete-btn"
                      onClick={() => handleDeleteSection(section.id)}
                    >
                      <Trash2 size={12} strokeWidth={2} />
                    </button>
                  </div>
                  <textarea
                    className="section-content-input"
                    placeholder="Add information..."
                    value={section.content}
                    onChange={e => {
                      updateSection(section.id, 'content', e.target.value)
                      e.target.style.height = 'auto'
                      e.target.style.height = e.target.scrollHeight + 'px'
                    }}
                    rows={1}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="entry-connected-panel">
            <div className="entry-info-header">
              <span className="entry-info-title">Connected Pages</span>
            </div>
            <div className="connected-list">
              {MOCK_CONNECTED.map(conn => (
                <div key={conn.id} className="connected-row">
                  <span className="connected-dot" style={{ background: conn.color }} />
                  <span className="connected-name">{conn.name}</span>
                  <ChevronRight size={14} strokeWidth={2} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="world-view">
      <div className="world-title-bar">
        <div className="world-title-bar-left">
          <div className="world-title-input-wrap">
            <span className="world-title-sizer world-title-cat">{catName || ' '}</span>
            <input
              className="world-title-input world-title-cat"
              value={catName}
              onChange={e => {
                setCatName(e.target.value)
                onCategoryNameChange(e.target.value)
              }}
            />
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="world-btn" onClick={onDeleteCategory}>
            <Trash2 size={12} strokeWidth={2} /> Delete Category
          </button>
          <button className="world-btn dark" onClick={addEntry}>
            <Plus size={12} strokeWidth={2.5} /> Entry
          </button>
        </div>
      </div>

      <div className="world-body">
        {entries.length === 0 ? (
          <p className="world-empty">
            Click <strong>+ Entry</strong> to add your first entry to this page!
          </p>
        ) : (
          <div className="entry-grid">
            {entries.map(entry => (
              <div
                key={entry.id}
                className="entry-card"
                onClick={() => handleSelectEntry(entry)}
              >
                <div className="entry-card-top">
                  <span className="entry-card-name">{entry.name}</span>
                  <span className="entry-card-connections">{entry.connections} Connections</span>
                </div>
                <p className="entry-card-blurb">{entry.blurb}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default WorldView