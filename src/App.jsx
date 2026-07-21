import { useState } from 'react'
import Topbar from './components/Topbar'
import Sidebar from './components/Sidebar'
import IssueEditor from './components/IssueEditor'
import WorldView from './components/WorldView'
import ConfirmModal from './components/ConfirmModal'
import UpgradeModal from './components/UpgradeModal'
import WelcomeState from './components/WelcomeState'
import BottomTabBar from './components/BottomTabBar'
import MobileView from './components/MobileView'
import MobileAccount from './components/MobileAccount'
import './styles/app.css'

const MOCK_ISSUES = [
  { id: 1, number: '001', title: 'The Weight of Salt', pages: 22, status: 'complete' },
  { id: 2, number: '002', title: 'A Long Walk to Nowhere', pages: 22, status: 'progress' },
  { id: 3, number: '003', title: 'Untitled', pages: 4, status: 'draft' },
  { id: 4, number: '004', title: 'Untitled', pages: 0, status: 'draft' },
  { id: 5, number: '005', title: 'Untitled', pages: 0, status: 'draft' },
]

const MOCK_CATEGORIES = [
  { id: 1, name: 'Characters', count: 8, color: '#C0392B' },
  { id: 2, name: 'Locations', count: 12, color: '#2980B9' },
  { id: 3, name: 'Factions', count: 5, color: '#27AE60' },
  { id: 4, name: 'Items', count: 7, color: '#F39C12' },
  { id: 5, name: 'Lore', count: 3, color: '#8E44AD' },
]

const CATEGORY_COLORS = ['#C0392B', '#2980B9', '#27AE60', '#F39C12', '#8E44AD', '#1ABC9C', '#E67E22', '#D63174']

const FREE_LIMITS = { universes: 1, pages: 20 }

function App() {
  const [sidebarTab, setSidebarTab] = useState('script')
  const [activeIssue, setActiveIssue] = useState(null)
  const [activeCategory, setActiveCategory] = useState({ id: 1, name: 'Characters', count: 8, color: '#C0392B' })
  const [activeUniverse, setActiveUniverse] = useState(null)
  const [universes, setUniverses] = useState([])
  const [issues, setIssues] = useState(MOCK_ISSUES)
  const [categories, setCategories] = useState(MOCK_CATEGORIES)
  const [modal, setModal] = useState(null)
  const [upgradeModal, setUpgradeModal] = useState(null)
  const [mobileTab, setMobileTab] = useState('script')

  const totalPages = issues.reduce((sum, i) => sum + (i.pages || 0), 0)

  const updateIssueTitle = (id, newTitle) => {
    setIssues(prev => prev.map(i => i.id === id ? { ...i, title: newTitle } : i))
  }

  const updateIssuePages = (id, pages) => {
    setIssues(prev => prev.map(i => i.id === id ? { ...i, pages } : i))
  }

  const updateCategoryName = (id, newName) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, name: newName } : c))
    setActiveCategory(prev => prev.id === id ? { ...prev, name: newName } : prev)
  }

  const handleSetActiveUniverse = (universe) => {
    if (!universe) { setActiveUniverse(null); return }
    if (!universes.find(u => u.id === universe.id) && universes.length >= FREE_LIMITS.universes) {
      setUpgradeModal('universe')
      return
    }
    if (!universes.find(u => u.id === universe.id)) {
      setUniverses(prev => [...prev, universe])
    }
    setActiveUniverse(universe)
  }

  const addIssue = () => {
    if (totalPages >= FREE_LIMITS.pages) { setUpgradeModal('pages'); return }
    const newIssue = {
      id: Date.now(),
      number: String(issues.length + 1).padStart(3, '0'),
      title: 'Untitled',
      pages: 1,
      status: 'draft'
    }
    setIssues(prev => [...prev, newIssue])
    setActiveIssue(newIssue)
  }

  const addCategory = () => {
    const newCategory = {
      id: Date.now(),
      name: 'New Category',
      count: 0,
      color: CATEGORY_COLORS[categories.length % CATEGORY_COLORS.length]
    }
    setCategories(prev => [...prev, newCategory])
    setActiveCategory(newCategory)
  }

  const deleteIssue = (id) => {
    const issue = issues.find(i => i.id === id)
    if (!issue) return
    if (issue.pages === 0) {
      setIssues(prev => prev.filter(i => i.id !== id))
      if (activeIssue?.id === id) setActiveIssue(null)
      return
    }
    setModal({
      title: `Delete Issue #${issue.number}?`,
      message: `Issue #${issue.number} has ${issue.pages} pages. Are you sure you want to delete it? This cannot be undone.`,
      onConfirm: () => {
        setIssues(prev => prev.filter(i => i.id !== id))
        if (activeIssue?.id === id) setActiveIssue(null)
        setModal(null)
      }
    })
  }

  const deleteCategory = (id) => {
    const category = categories.find(c => c.id === id)
    if (!category) return
    if (category.count === 0) {
      setCategories(prev => prev.filter(c => c.id !== id))
      if (activeCategory?.id === id) setActiveCategory(categories.find(c => c.id !== id) || null)
      return
    }
    setModal({
      title: `Delete ${category.name}?`,
      message: `${category.name} has ${category.count} entries. Are you sure you want to delete it? This cannot be undone.`,
      onConfirm: () => {
        setCategories(prev => prev.filter(c => c.id !== id))
        if (activeCategory?.id === id) setActiveCategory(categories.find(c => c.id !== id) || null)
        setModal(null)
      }
    })
  }

  return (
    <div className="app-shell">
      <Topbar activeUniverse={activeUniverse} setActiveUniverse={handleSetActiveUniverse} />

      <div className="app-body">

        {/* Desktop sidebar — hidden on mobile via CSS */}
        {activeUniverse && (
          <Sidebar
            issues={issues}
            categories={categories}
            sidebarTab={sidebarTab}
            setSidebarTab={setSidebarTab}
            activeIssue={activeIssue}
            setActiveIssue={setActiveIssue}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            onNewIssue={addIssue}
            onNewCategory={addCategory}
            onDeleteIssue={deleteIssue}
            onDeleteCategory={deleteCategory}
          />
        )}

        <main className="app-main">
          {!activeUniverse ? (
            <WelcomeState onGetStarted={() => {
              document.querySelector('.topbar-universe-dropdown')?.click()
            }} />
          ) : (
            <>
              {/* Desktop view — hidden on mobile */}
              <div className="desktop-only">
                {sidebarTab === 'world' ? (
                  <WorldView
                    activeCategory={activeCategory}
                    onCategoryNameChange={(newName) => updateCategoryName(activeCategory.id, newName)}
                    onDeleteCategory={() => deleteCategory(activeCategory.id)}
                    onConfirm={(config) => setModal(config)}
                  />
                ) : activeIssue ? (
                  <IssueEditor
                    issue={activeIssue}
                    onTitleChange={(newTitle) => updateIssueTitle(activeIssue.id, newTitle)}
                    onPagesChange={(pages) => updateIssuePages(activeIssue.id, pages)}
                    onDeleteIssue={() => deleteIssue(activeIssue.id)}
                  />
                ) : (
                  <p style={{ padding: '24px', color: 'var(--color-text-muted)', fontSize: '14px', lineHeight: '24px' }}>
                    Select an issue to get to work
                  </p>
                )}
              </div>

              {/* Mobile view — hidden on desktop */}
              <div className="mobile-only">
  {mobileTab === 'account' ? (
    <MobileAccount />
  ) : (
    <MobileView
      tab={mobileTab}
      issues={issues}
      categories={categories}
      onAddIssue={addIssue}
      onDeleteIssue={deleteIssue}
      onUpdateIssueTitle={updateIssueTitle}
      onUpdateIssuePages={updateIssuePages}
      onAddCategory={addCategory}
      onDeleteCategory={deleteCategory}
      onUpdateCategoryName={updateCategoryName}
      onConfirm={(config) => setModal(config)}
    />
  )}
</div>
            </>
          )}
        </main>
      </div>

      {activeUniverse && (
        <BottomTabBar activeTab={mobileTab} setActiveTab={setMobileTab} />
      )}

      {modal && (
        <ConfirmModal
          title={modal.title}
          message={modal.message}
          onConfirm={() => { modal.onConfirm(); setModal(null) }}
          onCancel={() => setModal(null)}
        />
      )}

      {upgradeModal && (
        <UpgradeModal
          reason={upgradeModal}
          onUpgrade={() => setUpgradeModal(null)}
          onCancel={() => setUpgradeModal(null)}
        />
      )}
    </div>
  )
}

export default App