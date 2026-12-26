
import ChatHeader from './ChatHeader'
import ChatInput from './ChatInput'
import ChatMessage from './ChatMessage'
import WelcomeScreen from './WelcomeScreen'

export default function ChatWindow({
  messages = [],
  onSendMessage,
  onResetChat,
  onOpenSidebar,
}) {
  const showConversation = messages.length > 0

  return (
    <main className="chat-window">
      <ChatHeader
        onOpenSidebar={onOpenSidebar}
        onResetChat={onResetChat}
        showConversation={showConversation}
      />

      <div className="chat-scroll-area">
        {showConversation ? (
          <div className="conversation-thread">
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                message={message}
              />
            ))}
          </div>
        ) : (
          <WelcomeScreen onSelectQuestion={onSendMessage} />
        )}
      </div>

      <ChatInput onSendMessage={onSendMessage} />
    </main>
  )
}
