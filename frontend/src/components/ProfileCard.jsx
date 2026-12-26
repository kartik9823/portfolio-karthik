import profileImg from '../assets/profile.jpg'
import { ExternalLinkIcon } from './Icons'

export default function ProfileCard({ isViewingProfile, onViewProfile }) {
  return (
    <section className="profile-card" aria-label="Profile">
      <div className="profile-avatar-wrap">
        <img
          src={profileImg}
          alt="Kartik Kumar Mishra"
          className="profile-avatar"
        />
      </div>
      <h2 className="profile-name">Kartik Kumar Mishra</h2>
      <p className="profile-role">Software Developer</p>
      <button
        type="button"
        className={`profile-link ${isViewingProfile ? 'is-active' : ''}`}
        onClick={onViewProfile}
      >
        <span>{isViewingProfile ? 'Viewing Profile' : 'View Profile'}</span>
        <ExternalLinkIcon size={12} />
      </button>
    </section>
  )
}
