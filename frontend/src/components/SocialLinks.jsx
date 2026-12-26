import {
  EmailIcon,
  GitHubIcon,
  LinkedInIcon,
  TwitterXIcon,
} from './Icons'

const SOCIAL_ITEMS = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/kartik-kumar-mishra/',
    Icon: LinkedInIcon,
    external: true,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/kartik9823',
    Icon: GitHubIcon,
    external: true,
  },
  {
    label: 'X (Twitter)',
    href: 'https://x.com/KartikKumar9823',
    Icon: TwitterXIcon,
    external: true,
  },
  {
    label: 'Email',
    href: 'mailto:kartik.kumar.mishra0905@gmail.com',
    Icon: EmailIcon,
    external: false,
  },
]

export default function SocialLinks() {
  return (
    <div className="sidebar-section">
      <h3 className="sidebar-section-title">Connect</h3>
      <ul className="sidebar-nav-list">
        {SOCIAL_ITEMS.map(({ label, href, Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              className="sidebar-nav-item"
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
            >
              <span className="sidebar-nav-icon">
                <Icon size={15} />
              </span>
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
