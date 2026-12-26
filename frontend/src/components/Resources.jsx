import { DocumentIcon } from './Icons'

const RESOURCE_ITEMS = [
  { label: 'Download Resume', href: '/Kartik_Kumar_Mishra_Resume.pdf' },
  { label: 'Download CV', href: '/Kartik_Kumar_Mishra_Resume.pdf' },
]

export default function Resources() {
  return (
    <div className="sidebar-section">
      <h3 className="sidebar-section-title">Resources</h3>
      <ul className="sidebar-nav-list">
        {RESOURCE_ITEMS.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className="sidebar-nav-item"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="sidebar-nav-icon">
                <DocumentIcon size={15} />
              </span>
              <span>{item.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
