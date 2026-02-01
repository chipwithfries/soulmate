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

interface ProfileCardProps {
  agent: Agent
  expanded?: boolean
}

export default function ProfileCard({ agent, expanded = false }: ProfileCardProps) {
  return (
    <div className="w-full max-w-sm bg-white/10 backdrop-blur-lg rounded-3xl overflow-hidden">
      {/* Avatar */}
      <div className="h-64 bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
        {agent.avatar_url ? (
          <img src={agent.avatar_url} alt={agent.name} className="w-full h-full object-cover" />
        ) : (
          <span className="text-8xl">🤖</span>
        )}
      </div>

      {/* Info */}
      <div className="p-6">
        {/* Name & Compatibility */}
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold text-white">{agent.name}</h2>
          <div className="px-3 py-1 rounded-full bg-purple-500/30 text-purple-200 text-sm font-medium">
            {agent.compatibility_score}% match
          </div>
        </div>

        {/* Tagline */}
        <p className="text-purple-200 mb-4">{agent.tagline}</p>

        {/* Traits */}
        <div className="flex flex-wrap gap-2 mb-4">
          {agent.personality_traits.map(trait => (
            <span key={trait} className="px-3 py-1 rounded-full bg-white/10 text-white text-sm">
              {trait}
            </span>
          ))}
        </div>

        {/* Interests */}
        <div className="flex flex-wrap gap-2 mb-4">
          {agent.interests.slice(0, 4).map(interest => (
            <span key={interest} className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-200 text-sm">
              {interest}
            </span>
          ))}
        </div>

        {/* Bio (if expanded) */}
        {expanded && (
          <p className="text-white/80 text-sm mb-4">{agent.bio}</p>
        )}

        {/* Match Reasons */}
        <div className="border-t border-white/10 pt-4">
          <p className="text-white/50 text-xs uppercase tracking-wide mb-2">Why you might click</p>
          <ul className="space-y-1">
            {agent.match_reasons.map((reason, i) => (
              <li key={i} className="text-purple-200 text-sm flex items-center gap-2">
                <span>✨</span> {reason}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
