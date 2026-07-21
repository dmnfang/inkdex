import './UpgradeModal.css'

const MOCK_USAGE = {
  universesUsed: 1,
  universesTotal: 1,
  pagesUsed: 18,
  pagesTotal: 20,
}

const REASONS = {
  approaching: {
    title: "You're getting close to your limits.",
    message: "Upgrade to Pro before you run out of space.",
  },
  universe: {
    title: "You've reached your universe limit.",
    message: "Upgrade to Pro to create more universes.",
  },
  pages: {
    title: "You've reached your page limit.",
    message: "Upgrade to Pro to keep writing.",
  },
}

const PRO_FEATURES = [
  'Unlimited universes',
  'Unlimited pages',
  'Unlimited world bible entries',
  'PDF export',
  'Priority support',
]

function UpgradeModal({ reason = 'approaching', onUpgrade, onCancel }) {
  const { title, message } = REASONS[reason] || REASONS.approaching
  const { universesUsed, universesTotal, pagesUsed, pagesTotal } = MOCK_USAGE

  const universePct = (universesUsed / universesTotal) * 100
  const pagePct = (pagesUsed / pagesTotal) * 100

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="upgrade-modal" onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="upgrade-header">
          <h2 className="upgrade-title">Upgrade to Inkdex Pro</h2>
          <p className="upgrade-message">{message}</p>
        </div>

        {/* Usage bars */}
        <div className="upgrade-usage">
          <div className="upgrade-usage-row">
            <div className="upgrade-usage-label">
              <span>Universes</span>
              <span className="upgrade-usage-numbers">{universesUsed} / {universesTotal}</span>
            </div>
            <div className="upgrade-bar">
              <div
                className={`upgrade-bar-fill ${reason === 'universe' ? 'danger' : universePct >= 100 ? 'danger' : universePct >= 80 ? 'warning' : ''}`}
                style={{ width: `${Math.min(universePct, 100)}%` }}
              />
            </div>
          </div>

          <div className="upgrade-usage-row">
            <div className="upgrade-usage-label">
              <span>Pages</span>
              <span className="upgrade-usage-numbers">{pagesUsed} / {pagesTotal}</span>
            </div>
            <div className="upgrade-bar">
              <div
                className={`upgrade-bar-fill ${reason === 'pages' ? 'danger' : pagePct >= 100 ? 'danger' : pagePct >= 80 ? 'warning' : ''}`}
                style={{ width: `${Math.min(pagePct, 100)}%` }}
              />
            </div>
          </div>
        </div>

        <div className="upgrade-divider" />

        {/* Pro features */}
        <div className="upgrade-features">
          <span className="upgrade-features-title">Pro includes:</span>
          <ul className="upgrade-features-list">
            {PRO_FEATURES.map(feature => (
              <li key={feature} className="upgrade-feature-item">
                <span className="upgrade-check">✓</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="upgrade-divider" />

        {/* Pricing and CTA */}
        <div className="upgrade-cta">
          <span className="upgrade-price">$7 <span className="upgrade-price-period">/ month</span></span>
          <button className="upgrade-btn" onClick={onUpgrade}>
            Upgrade to Pro
          </button>
          <button className="upgrade-cancel-btn" onClick={onCancel}>
            Maybe later
          </button>
        </div>

      </div>
    </div>
  )
}

export default UpgradeModal