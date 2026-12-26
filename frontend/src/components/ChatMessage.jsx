import { Fragment } from 'react'
import { SparklesIcon } from './Icons'

function renderInline(text) {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g)

  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return <strong key={idx}>{token.slice(2, -2)}</strong>
    }
    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      return (
        <code key={idx} className="message-inline-code">
          {token.slice(1, -1)}
        </code>
      )
    }
    if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      return <em key={idx}>{token.slice(1, -1)}</em>
    }
    return <Fragment key={idx}>{token}</Fragment>
  })
}

function renderMarkdown(content) {
  const normalized = content.replace(/<br\s*\/?>/gi, '\n')
  const lines = normalized.split('\n')
  const blocks = []
  let listItems = []
  let listOrdered = false

  const flushList = () => {
    if (listItems.length === 0) return
    const Tag = listOrdered ? 'ol' : 'ul'
    blocks.push(
      <Tag key={`list-${blocks.length}`} className="message-list">
        {listItems.map((item, idx) => (
          <li key={idx}>{renderInline(item)}</li>
        ))}
      </Tag>
    )
    listItems = []
  }

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim()

    if (!line) {
      flushList()
      return
    }

    // Skip markdown table separator rows like |---|---|
    if (/^\|?[\s:-]+\|[\s|:-]*$/.test(line)) {
      return
    }

    const headingMatch = line.match(/^#{1,4}\s+(.*)$/)
    if (headingMatch) {
      flushList()
      blocks.push(
        <h3 key={`h-${idx}`} className="message-subheading">
          {renderInline(headingMatch[1])}
        </h3>
      )
      return
    }

    const bulletMatch = line.match(/^(?:[-*•])\s+(.*)$/)
    if (bulletMatch) {
      if (listItems.length > 0 && listOrdered) flushList()
      listOrdered = false
      listItems.push(bulletMatch[1])
      return
    }

    const orderedMatch = line.match(/^\d+\.\s+(.*)$/)
    if (orderedMatch) {
      if (listItems.length > 0 && !listOrdered) flushList()
      listOrdered = true
      listItems.push(orderedMatch[1])
      return
    }

    flushList()
    blocks.push(
      <p key={`p-${idx}`} className="message-paragraph">
        {renderInline(line)}
      </p>
    )
  })

  flushList()
  return blocks
}

export default function ChatMessage({ message }) {
  if (message.role === 'user') {
    return (
      <div className="message-row message-row--user">
        <div className="message-bubble message-bubble--user">
          <p className="message-text">{message.content}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="message-row message-row--assistant">
      <div className="ai-badge ai-badge--sm message-avatar" aria-hidden="true">
        <SparklesIcon size={15} />
      </div>

      <div className="message-bubble message-bubble--assistant">
        {message.content ? (
          <div className="message-markdown">{renderMarkdown(message.content)}</div>
        ) : message.isStreaming ? (
          <div className="typing-indicator">
            <span></span>
            <span></span>
            <span></span>
            <span className="sr-only">AI is generating a response</span>
          </div>
        ) : null}
      </div>
    </div>
  )
}
