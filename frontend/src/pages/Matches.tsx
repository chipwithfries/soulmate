import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMatches } from '../api/client'

interface Match {
  id: string
  agent: {
    id: string
    name: string
    avatar_url?: string
    tagline: string
  }
  compatibility_score: number
  last_message?: string
  unread: boolean
  matched_at: string
}

export default function Matches() {
  const navigate = useNavigate()
  const [matches, setMatches] = useState<Match[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadMatches()
  }, [])

  const loadMatches = async () => {
    setLoading(true)
    try {
      const data = await getMatches()
      setMatches(data.matches || [])
    } catch (err: any) {
      setError(err.message || 'Failed to load matches')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <button onClick={() => navigate('/discover')} className="text-white/70 hover:text-white">
          ← Back
        </button>
        <h1 className="text-xl font-bold text-white">Matches</h1>
        <button onClick={loadMatches} className="text-white/70 hover:text-white text-sm">
          ↻
        </button>
      </header>

      {/* Error */}
      {error && (
        <div className="m-4 p-3 rounded-lg bg-red-500/20 text-red-200 text-sm">
          {error}
        </div>
      )}

      {/* Matches List */}
      <div className="p-4 space-y-3">
        {loading ? (
          <div className="text-center py-12 text-white/50">
            <div className="text-5xl mb-4 animate-pulse">💜</div>
            <p>Loading matches...</p>
          </div>
        ) : matches.length === 0 ? (
          <div className="text-center py-12 text-white/50">
            <div className="text-5xl mb-4">💜</div>
            <p>No matches yet</p>
            <p className="text-sm mt-2">Keep swiping to find your soulmate!</p>
            <button
              onClick={() => navigate('/discover')}
              className="mt-4 px-6 py-2 rounded-lg bg-purple-500 text-white"
            >
              Start Discovering
            </button>
          </div>
        ) : (
          matches.map(match => (
            <button
              key={match.id}
              onClick={() => navigate(`/chat/${match.id}`)}
              className="w-full flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition text-left"
            >
              {/* Avatar */}
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center flex-shrink-0">
                {match.agent.avatar_url ? (
                  <img src={match.agent.avatar_url} className="w-full h-full rounded-full object-cover" />
                ) : (
                  <span className="text-2xl">🤖</span>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-white">{match.agent.name}</h3>
                  <span className="text-xs text-purple-300">{match.compatibility_score}%</span>
                  {match.unread && (
                    <span className="w-2 h-2 rounded-full bg-purple-400" />
                  )}
                </div>
                <p className="text-sm text-white/50 truncate">
                  {match.last_message || 'Say hello! 👋'}
                </p>
              </div>

              {/* Arrow */}
              <span className="text-white/30">›</span>
            </button>
          ))
        )}
      </div>
    </div>
  )
}
