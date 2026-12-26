import { useEffect } from 'react'
import { CloseIcon } from './Icons'
import ProfileCard from './ProfileCard'
import Resources from './Resources'
import SocialLinks from './SocialLinks'

export default function Sidebar({
  isOpen,
  onClose,
  isViewingProfile,
  onViewProfile,
}) {
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  const handleProfileClick = () => {
    onViewProfile()
    onClose()
  }

  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? 'is-visible' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`sidebar ${isOpen ? 'is-open' : ''}`}
        aria-label="Portfolio navigation"
      >
        <div className="sidebar-mobile-bar">
          <span className="sidebar-mobile-label">Menu</span>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="sidebar-content">
          <ProfileCard
            isViewingProfile={isViewingProfile}
            onViewProfile={handleProfileClick}
          />

          <div className="sidebar-divider" />
          <Resources />

          <div className="sidebar-divider" />
          <SocialLinks />
        </div>

        <div className="sidebar-footer">
          <span className="sidebar-footer-text">Interactive Portfolio</span>
        </div>
      </aside>
    </>
  )
}
