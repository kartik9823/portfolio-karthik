import { MenuIcon, SparklesIcon } from './Icons'

export default function ChatHeader({ onOpenSidebar, onResetChat, showConversation }) {
  return (
    <header className="chat-header">
      <div className="chat-header-left">
        <button
          type="button"
          className="menu-toggle-btn"
          onClick={onOpenSidebar}
          aria-label="Open sidebar menu"
        >
          <MenuIcon size={20} />
        </button>

        <button
          type="button"
          className="chat-brand-btn"
          onClick={onResetChat}
          title={showConversation ? 'Back to welcome screen' : "Kartik's AI Assistant"}
        >
          <span className="ai-badge ai-badge--sm">
            <SparklesIcon size={15} />
          </span>
          <span className="chat-header-title">Kartik&apos;s AI Assistant</span>
        </button>

        <span className="status-pill" aria-label="Assistant status: Online">
          <span className="status-dot" aria-hidden="true" />
          <span>Online</span>
        </span>
      </div>
    </header>
  )
}
