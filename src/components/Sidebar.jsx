import './Sidebar.css'

function Sidebar({ issues, categories, sidebarTab, setSidebarTab, activeIssue, setActiveIssue, activeCategory, setActiveCategory, onNewIssue, onNewCategory }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-toggle">
          <button
            className={`toggle-btn ${sidebarTab === 'script' ? 'active' : ''}`}
            onClick={() => setSidebarTab('script')}
          >
            Script
          </button>
          <button
            className={`toggle-btn ${sidebarTab === 'world' ? 'active' : ''}`}
            onClick={() => setSidebarTab('world')}
          >
            World
          </button>
        </div>
        <button
          className="sidebar-new-btn"
          onClick={sidebarTab === 'script' ? onNewIssue : onNewCategory}
        >
          {sidebarTab === 'script' ? '+ New Issue' : '+ New Category'}
        </button>
      </div>

      {sidebarTab === 'script' ? (
        <div className="sidebar-list">
          {issues.map(issue => (
            <div
              key={issue.id}
              className={`issue-row ${activeIssue?.id === issue.id ? 'active' : ''}`}
              onClick={() => setActiveIssue(issue)}
            >
              <div className="issue-row-top">
                <span className={`issue-pip pip-${issue.status}`} />
                <span className="issue-num-label">Issue #{issue.number}</span>
                <span className="issue-page-count">{issue.pages} pages</span>
              </div>
              {activeIssue?.id === issue.id && (
                <>
                  <div className="issue-expanded-title">{issue.title}</div>
                  <div className="issue-expanded-footer">
                    <span className={`issue-status-badge ${issue.status}`}>
                      {issue.status === 'complete' ? 'Complete' : issue.status === 'progress' ? 'In Progress' : 'Draft'}
                    </span>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="sidebar-list">
          {categories.map(cat => (
            <div
              key={cat.id}
              className={`category-row ${activeCategory?.id === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              <span className="cat-dot" style={{ background: cat.color }} />
              <span className="cat-label">{cat.name}</span>
              <span className="cat-count">{cat.count}</span>
            </div>
          ))}
        </div>
      )}
    </aside>
  )
}

export default Sidebar