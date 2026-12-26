import { useState } from 'react'
import { SendArrowIcon } from './Icons'

export default function ChatInput({ onSendMessage }) {
  const [value, setValue] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = value.trim()

    if (trimmed && typeof onSendMessage === 'function') {
      onSendMessage(trimmed)
      setValue('')
    }
  }

  return (
    <div className="chat-composer-wrap">
      <form className="chat-composer" onSubmit={handleSubmit}>
        <input
          type="text"
          className="chat-input"
          placeholder="Ask anything about Kartik..."
          aria-label="Ask anything about Kartik"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button
          type="submit"
          className="send-btn"
          aria-label="Send message"
        >
          <SendArrowIcon size={16} />
        </button>
      </form>
      <p className="composer-disclaimer">
        AI-generated responses based on Kartik&apos;s professional profile.
      </p>
    </div>
  )
}
