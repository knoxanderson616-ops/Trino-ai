import { useState } from 'react'
import {
  Archive,
  ArrowUp,
  Atom,
  BookOpen,
  ChevronRight,
  Compass,
  History,
  Menu,
  Mic,
  Plus,
  Settings,
  Sparkles,
  SquarePen,
  X,
} from 'lucide-react'
import './App.css'

const suggestions = [
  { icon: Compass, title: 'Explore ideas', text: 'Help me brainstorm a project' },
  { icon: BookOpen, title: 'Learn something', text: 'Explain a complex topic simply' },
  { icon: Sparkles, title: 'Create', text: 'Draft an image or a piece of writing' },
]

function App() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [prompt, setPrompt] = useState('')
  const [messages, setMessages] = useState([])
  const [activeMode, setActiveMode] = useState('Smart')

  const sendMessage = (text = prompt) => {
    const content = text.trim()
    if (!content) return
    setMessages((current) => [
      ...current,
      { role: 'user', text: content },
      {
        role: 'assistant',
        text: `I’m ready to help with “${content}”. What would you like me to focus on first?`,
      },
    ])
    setPrompt('')
  }

  const startSuggestion = (text) => {
    setPrompt(text)
  }

  return (
    <main className="app-shell">
      <aside className={`sidebar ${drawerOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-head">
          <div className="brand brand-small">
            <div className="brand-mark"><Atom size={19} strokeWidth={2.2} /></div>
            <span>TRINO</span>
          </div>
          <button className="icon-button close-drawer" aria-label="Close menu" onClick={() => setDrawerOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <button className="new-chat" onClick={() => { setMessages([]); setDrawerOpen(false) }}>
          <SquarePen size={18} />
          <span>New chat</span>
          <kbd>N</kbd>
        </button>

        <nav className="side-nav" aria-label="Primary">
          <button className="nav-item active"><Sparkles size={18} /><span>Chats</span></button>
          <button className="nav-item"><Archive size={18} /><span>Archive</span></button>
        </nav>

        <div className="history">
          <div className="history-label">Recent</div>
          <button className="history-item">
            <span>Trip to Kyoto</span>
            <ChevronRight size={15} />
          </button>
          <button className="history-item">
            <span>Morning workout plan</span>
            <ChevronRight size={15} />
          </button>
          <button className="history-item">
            <span>React components</span>
            <ChevronRight size={15} />
          </button>
        </div>

        <button className="profile">
          <div className="avatar">KA</div>
          <div className="profile-copy">
            <strong>Knox Anderson</strong>
            <span>Personal workspace</span>
          </div>
          <Settings size={18} />
        </button>
      </aside>

      {drawerOpen && <button className="drawer-backdrop" aria-label="Close menu" onClick={() => setDrawerOpen(false)} />}

      <section className="chat-view">
        <header className="topbar">
          <button className="icon-button menu-button" aria-label="Open menu" onClick={() => setDrawerOpen(true)}>
            <Menu size={22} />
          </button>
          <div className="mobile-brand">
            <div className="brand-mark"><Atom size={18} /></div>
            <span>TRINO</span>
          </div>
          <button className="model-picker" onClick={() => setActiveMode(activeMode === 'Smart' ? 'Fast' : 'Smart')}>
            <span className="status-dot" />
            <span>{activeMode}</span>
            <ChevronRight size={15} />
          </button>
          <button className="icon-button top-new" aria-label="New chat" onClick={() => setMessages([])}>
            <SquarePen size={20} />
          </button>
        </header>

        <div className={`conversation ${messages.length ? 'has-messages' : ''}`}>
          {messages.length === 0 ? (
            <div className="welcome">
              <div className="orb" aria-hidden="true">
                <div className="orb-core"><Atom size={28} strokeWidth={1.7} /></div>
              </div>
              <p className="eyebrow">TRINO AI</p>
              <h1>How can I help you today?</h1>
              <p className="welcome-subtitle">Ask anything, create freely, and move faster.</p>

              <div className="suggestions">
                {suggestions.map(({ icon: Icon, title, text }) => (
                  <button className="suggestion" key={title} onClick={() => startSuggestion(text)}>
                    <Icon size={20} />
                    <div>
                      <strong>{title}</strong>
                      <span>{text}</span>
                    </div>
                    <ChevronRight size={17} />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="message-list">
              {messages.map((message, index) => (
                <div className={`message ${message.role}`} key={`${message.role}-${index}`}>
                  {message.role === 'assistant' && (
                    <div className="mini-orb"><Atom size={16} /></div>
                  )}
                  <div className="message-bubble">{message.text}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="composer-wrap">
          <form className="composer" onSubmit={(event) => { event.preventDefault(); sendMessage() }}>
            <button type="button" className="plus-button" aria-label="Add attachment"><Plus size={21} /></button>
            <input
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="Message Trino..."
              aria-label="Message Trino"
            />
            {prompt ? (
              <button type="submit" className="send-button" aria-label="Send message"><ArrowUp size={20} /></button>
            ) : (
              <button type="button" className="mic-button" aria-label="Voice input"><Mic size={20} /></button>
            )}
          </form>
          <p className="disclaimer">Trino can make mistakes. Check important information.</p>
        </div>
      </section>
    </main>
  )
}

export default App
