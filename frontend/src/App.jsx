import { useState } from 'react'
import './App.css'
import ChatWindow from './components/ChatWindow'
import ProfileDashboard from './components/ProfileDashboard'
import Sidebar from './components/Sidebar'

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [activeView, setActiveView] = useState('chat')
  const [messages, setMessages] = useState([])

  const handleSendMessage = async (content) => {
    const trimmed = content.trim()
    if (!trimmed) return

    const userMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: trimmed,
    }

    const assistantId = crypto.randomUUID()
    const assistantMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
    }

    setMessages((prevMessages) => [...prevMessages, userMessage, assistantMessage])

    try {
      const apiUrl = `${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/chat`
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: trimmed }),
      })

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      if (!response.body) {
        const text = await response.text()
        setMessages((prevMessages) =>
          prevMessages.map((msg) =>
            msg.id === assistantId ? { ...msg, content: text } : msg
          )
        )
        return
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let accumulated = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        accumulated += decoder.decode(value, { stream: true })
        setMessages((prevMessages) =>
          prevMessages.map((msg) =>
            msg.id === assistantId ? { ...msg, content: accumulated } : msg
          )
        )
      }
    } catch (error) {
      setMessages((prevMessages) =>
        prevMessages.map((msg) =>
          msg.id === assistantId
            ? {
                ...msg,
                content: `Sorry, I couldn't reach the backend (${error.message}). Make sure the backend server is running on http://localhost:8000.`,
              }
            : msg
        )
      )
    }
  }

  const handleResetChat = () => {
    setMessages([])
    setActiveView('chat')
  }

  return (
    <div className="app-shell">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        isViewingProfile={activeView === 'profile'}
        onViewProfile={() => setActiveView('profile')}
      />

      {activeView === 'profile' ? (
        <ProfileDashboard
          onOpenSidebar={() => setIsSidebarOpen(true)}
          onAskAI={() => setActiveView('chat')}
        />
      ) : (
        <ChatWindow
          messages={messages}
          onSendMessage={handleSendMessage}
          onResetChat={handleResetChat}
          onOpenSidebar={() => setIsSidebarOpen(true)}
        />
      )}
    </div>
  )
}

export default App
