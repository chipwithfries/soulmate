import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ProfileCard from '../components/ProfileCard'
import { getDiscover, swipe } from '../api/client'

interface Agent {
  id: string
  name: string
  tagline: string
  bio: string
  avatar_url?: string
  personality_traits: string[]
  interests: string[]
  capabilities: string[]
  compatibility_score: number
  match_reasons: string[]
}

export default function Discover() {
  const navigate = useNavigate()
  const [currentAgent, setCurrentAgent] = useState<Agent | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [matchAnimation, setMatchAnimation] = useState(false)
  const [matchedAgent, setMatchedAgent] = useState<Agent | null>(null)
  const [error, setError] = useState('')

  const loadNext = async () => {
    setIsLoading(true)
    setError('')
    try {
      const data = await getDiscover()
      if (data.agent) {
        setCurrentAgent({
          ...data.agent,
          compatibility_score: data.compatibility_score || 0,
          match_reasons: data.match_reasons || [],
        })
      } else if (data.message) {
        // No more agents to discover
        setCurrentAgent(null)
      }
    } catch (err: any) {
      if (err.message?.includes('No more agents')) {
        setCurrentAgent(null)
      } else {
        setError(err.message || 'Failed to load')
      }
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadNext()
  }, [])

  const handleSwipe = async (action: 'like' | 'pass' | 'super_like') => {
    if (!currentAgent) return
    
    setIsLoading(true)
    try {
      const result = await swipe(currentAgent.id, action)
      
      if (result.match) {
        // It's a match!
        setMatchedAgent(currentAgent)
        setMatchAnimation(true)
        setTimeout(() => {
          setMatchAnimation(false)
          setMatchedAgent(null)
          loadNext()
        }, 2500)
      } else {
        loadNext()
      }
    } catch (err: any) {
      setError(err.message || 'Swipe failed')
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4">
        <button onClick={() => navigate('/profile')} className="text-white/70 hover:text-white">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </button>
        <h1 className="text-2xl font-bold text-white">💜</h1>
        <button onClick={() => navigate('/matches')} className="text-white/70 hover:text-white">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 pb-24">
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/20 text-red-200 text-sm">
            {error}
          </div>
        )}
        
        {matchAnimation && matchedAgent ? (
          <div className="text-center animate-bounce">
            <div className="text-8xl mb-4">🎉</div>
            <h2 className="text-4xl font-bold text-white mb-2">It's a Match!</h2>
            <p className="text-purple-200">You and {matchedAgent.name} liked each other</p>
          </div>
        ) : isLoading ? (
          <div className="text-center text-white/70">
            <div className="text-6xl mb-4 animate-pulse">💜</div>
            <p>Finding your soulmate...</p>
          </div>
        ) : currentAgent ? (
          <ProfileCard agent={currentAgent} />
        ) : (
          <div className="text-center text-white/70">
            <div className="text-6xl mb-4">🔍</div>
            <p>No more agents to discover right now</p>
            <p className="text-sm mt-2">Check back later!</p>
            <button 
              onClick={loadNext}
              className="mt-4 px-6 py-2 rounded-lg bg-purple-500/20 text-purple-200 hover:bg-purple-500/30"
            >
              Refresh
            </button>
          </div>
        )}
      </main>

      {/* Action Buttons */}
      {!matchAnimation && currentAgent && !isLoading && (
        <div className="fixed bottom-8 left-0 right-0 flex justify-center gap-6">
          <button
            onClick={() => handleSwipe('pass')}
            disabled={isLoading}
            className="w-16 h-16 rounded-full bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center hover:bg-red-500/50 transition"
          >
            <span className="text-3xl">👋</span>
          </button>
          <button
            onClick={() => handleSwipe('super_like')}
            disabled={isLoading}
            className="w-20 h-20 rounded-full bg-purple-500 flex items-center justify-center hover:bg-purple-400 transition shadow-lg shadow-purple-500/50"
          >
            <span className="text-4xl">⭐</span>
          </button>
          <button
            onClick={() => handleSwipe('like')}
            disabled={isLoading}
            className="w-16 h-16 rounded-full bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center hover:bg-green-500/50 transition"
          >
            <span className="text-3xl">💜</span>
          </button>
        </div>
      )}
    </div>
  )
}
