import './BottomTabBar.css'

const MOCK_USER = { initials: 'CK' }

function BottomTabBar({ activeTab, setActiveTab }) {
  return (
    <nav className="bottom-tab-bar">
      <button
        className={`bottom-tab-pill ${activeTab === 'script' ? 'active' : ''}`}
        onClick={() => setActiveTab('script')}
      >
        Script
      </button>
      <button
        className={`bottom-tab-pill ${activeTab === 'world' ? 'active' : ''}`}
        onClick={() => setActiveTab('world')}
      >
        World
      </button>
      <button
        className={`bottom-tab-pill ${activeTab === 'account' ? 'active' : ''}`}
        onClick={() => setActiveTab('account')}
      >
        {MOCK_USER.initials}
      </button>
    </nav>
  )
}

export default BottomTabBar