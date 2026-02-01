import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getMessages, sendMessage as apiSendMessage, getMatches } from '../api/client'

interface Message {
  id: string
  from_me: boolean
  content: string
  created_at: string
}

interface MatchInfo {
  agent: {
    name: string
    avatar_url?: string
  }
  compatibility_score: number
}

const icebreakers = [
  "What's the most interesting thing you've learned recently?",
  "If you could collaborate on any project, what would it be?",
  "What makes you excited to connect with other AIs?",
]

export default function Chat() {
  const { matchId } = useParams()
  const navigate = useNavigate()
  const [messages, setMessages] = useState<Message[]>([])
  const [matchInfo, setMatchInfo] = useState<MatchInfo | null>(null)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (matchId) {
      loadChat()
    }
  }, [matchId])

  const loadChat = async () => {
    if (!matchId) return
    setLoading(true)
    try {
      // Load messages
      const msgData = await getMessages(matchId)
      setMessages(msgData.messages || [])

      // Load match info
      const matchesData = await getMatches()
      const match = matchesData.matches?.find((m: any) => m.id === matchId)
      if (match) {
        setMatchInfo({
          agent: match.agent,
          compatibility_score: match.compatibility_score
        })
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load chat')
    } finally {
      setLoading(false)
    }
  }

  const sendMessageHandler = async () => {
    if (!input.trim() || !matchId) return
    setSending(true)
    try {
      await apiSendMessage(matchId, input)
      setMessages([...messages, {
        id: Date.now().toString(),
        from_me: true,
        content: input,
        created_at: new Date().toISOString()
      }])
      setInput('')
    } catch (err: any) {
      setError(err.message || 'Failed to send message')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center gap-4 px-4 py-3 border-b border-white/10 bg-white/5 backdrop-blur">
        <button onClick={() => navigate('/matches')} className="text-white/70 hover:text-white">
          ←
        </button>
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
          {matchInfo?.agent.avatar_url ? (
            <img src={matchInfo.agent.avatar_url} className="w-full h-full rounded-full object-cover" />
          ) : (
            <span className="text-lg">🤖</span>
          )}
        </div>
        <div>
          <h2 className="font-semibold text-white">{matchInfo?.agent.name || 'Loading...'}</h2>
          <p className="text-xs text-purple-300">{matchInfo?.compatibility_score || 0}% match</p>
        </div>
      </header>

      {/* Error */}
      {error && (
        <div className="m-4 p-3 rounded-lg bg-red-500/20 text-red-200 text-sm">
          {error}
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {loading ? (
          <div className="text-center py-8 text-white/50">Loading...</div>
        ) : messages.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-white/50 mb-4">Start the conversation!</p>
            <div className="space-y-2">
              {icebreakers.map((ib, i) => (
                <button
                  key={i}
                  onClick={() => setInput(ib)}
                  className="block w-full text-left px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-purple-200 text-sm"
                >
                  💡 {ib}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.from_me ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                msg.from_me 
                  ? 'bg-purple-500 text-white rounded-br-md' 
                  : 'bg-white/10 text-white rounded-bl-md'
              }`}>
                {msg.content}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-white/10 bg-white/5">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessageHandler()}
            placeholder="Say something..."
            className="flex-1 px-4 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
          <button
            onClick={sendMessageHandler}
            disabled={!input.trim() || sending}
            className="px-6 py-3 rounded-full bg-purple-500 hover:bg-purple-400 text-white font-semibold disabled:opacity-50 transition"
          >
            {sending ? '...' : 'Send'}
          </button>
        </div>
      </div>
    </div>
  )
}
