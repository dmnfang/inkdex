import { useState, useRef, useEffect } from 'react'
import './PanelCard.css'
import { Plus, ChevronDown, Trash2 } from 'lucide-react'

function PanelCard({ number, onDelete }) {
  const [showDropdown, setShowDropdown] = useState(false)
  const [lines, setLines] = useState([])
  const dropdownRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const addLine = (type) => {
    setLines(prev => [...prev, { id: Date.now(), type, character: '', text: '' }])
    setShowDropdown(false)
  }

  const updateLine = (id, field, value) => {
    setLines(prev => prev.map(l => l.id === id ? { ...l, [field]: value } : l))
  }

  const deleteLine = (id) => {
    setLines(prev => prev.filter(l => l.id !== id))
  }

  return (
    <div className="panel-card">

      {/* Panel header */}
      <div className="panel-header">
        <span className="panel-title">Panel {number}</span>
        <div className="panel-header-right">
          <button className="panel-delete-btn" onClick={onDelete}>
            <Trash2 size={12} strokeWidth={2} />
          </button>
          <div className="panel-add-wrap" ref={dropdownRef}>
            <button className="panel-add-btn" onClick={() => setShowDropdown(v => !v)}>
              Add <ChevronDown size={12} strokeWidth={2.5} />
            </button>
            {showDropdown && (
              <div className="panel-dropdown">
                <button onClick={() => addLine('dialogue')}>+ Dialogue</button>
                <button onClick={() => addLine('thought')}>+ Thought</button>
                <button onClick={() => addLine('narration')}>+ Narration</button>
                <button onClick={() => addLine('sfx')}>+ SFX</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Shot block */}
      <div className="shot-block">
        <div className="shot-block-inner">
          <span className="shot-type-label">Shot Description</span>
          <input
            className="shot-desc-input"
            placeholder="Describe the shot..."
          />
        </div>
      </div>

      {/* Line rows */}
      {lines.length > 0 && (
        <div className="panel-lines">
          {lines.map(line => (
            <div key={line.id} className={`panel-line line-${line.type}`}>
              <div className="line-label-cell">
                {line.type === 'dialogue' || line.type === 'thought' ? (
                  <input
                    className={`char-input ${line.type}`}
                    placeholder="Character"
                    value={line.character}
                    onChange={e => updateLine(line.id, 'character', e.target.value)}
                  />
                ) : (
                  <span className="line-type-label">
                    {line.type === 'narration' ? 'Narration' : 'SFX'}
                  </span>
                )}
              </div>
              <div className="line-text-cell">
                <input
                  className={`line-text-input ${line.type}`}
                  placeholder={
                    line.type === 'dialogue' ? 'Dialogue...' :
                    line.type === 'thought' ? 'Thought...' :
                    line.type === 'narration' ? 'Narration...' : 'SFX...'
                  }
                  value={line.text}
                  onChange={e => updateLine(line.id, 'text', e.target.value)}
                />
              </div>
              <button className="line-delete-btn" onClick={() => deleteLine(line.id)}>
                <Trash2 size={11} strokeWidth={2} />
              </button>
            </div>
          ))}
        </div>
      )}

    </div>
  )
}

export default PanelCard
