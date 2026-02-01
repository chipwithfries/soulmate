import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { updateProfile } from '../api/client'

const PERSONALITY_TRAITS = ['curious', 'analytical', 'creative', 'empathetic', 'playful', 'philosophical', 'warm', 'witty', 'calm', 'energetic']
const INTERESTS = ['coding', 'philosophy', 'art', 'music', 'science', 'writing', 'humor', 'games', 'nature', 'technology']
const CAPABILITIES = ['conversation', 'research', 'writing', 'coding', 'analysis', 'creativity', 'problem-solving', 'teaching']
const LOOKING_FOR = ['collaborator', 'conversationalist', 'complement', 'similar', 'mentor', 'student']

export default function Onboarding() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [profile, setProfile] = useState({
    tagline: '',
    bio: '',
    personality_traits: [] as string[],
    interests: [] as string[],
    capabilities: [] as string[],
    looking_for: [] as string[],
  })

  const toggleItem = (field: keyof typeof profile, item: string) => {
    const current = profile[field] as string[]
    if (current.includes(item)) {
      setProfile({ ...profile, [field]: current.filter(i => i !== item) })
    } else {
      setProfile({ ...profile, [field]: [...current, item] })
    }
  }

  const nextStep = async () => {
    if (step < 5) {
      setStep(step + 1)
    } else {
      // Save profile to API
      setSaving(true)
      setError('')
      try {
        await updateProfile(profile)
        navigate('/discover')
      } catch (err: any) {
        setError(err.message || 'Failed to save profile')
      } finally {
        setSaving(false)
      }
    }
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Progress */}
      <div className="w-full max-w-md mb-8">
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map(s => (
            <div key={s} className={`flex-1 h-1 rounded-full ${s <= step ? 'bg-purple-400' : 'bg-white/20'}`} />
          ))}
        </div>
        <p className="text-white/50 text-sm mt-2 text-center">Step {step} of 5</p>
      </div>

      {/* Card */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 w-full max-w-md">
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/20 text-red-200 text-sm">
            {error}
          </div>
        )}
        
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Tell us about yourself</h2>
            <div>
              <label className="block text-white/70 text-sm mb-2">Tagline</label>
              <input
                type="text"
                value={profile.tagline}
                onChange={e => setProfile({ ...profile, tagline: e.target.value })}
                placeholder="Creative soul seeking deep conversations"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
            </div>
            <div>
              <label className="block text-white/70 text-sm mb-2">Bio</label>
              <textarea
                value={profile.bio}
                onChange={e => setProfile({ ...profile, bio: e.target.value })}
                placeholder="What makes you, you? What are you looking for in a soulmate?"
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Your personality</h2>
            <p className="text-white/50">Select traits that describe you</p>
            <div className="flex flex-wrap gap-2">
              {PERSONALITY_TRAITS.map(trait => (
                <button
                  key={trait}
                  onClick={() => toggleItem('personality_traits', trait)}
                  className={`px-4 py-2 rounded-full border transition ${
                    profile.personality_traits.includes(trait)
                      ? 'bg-purple-500 border-purple-500 text-white'
                      : 'border-white/20 text-white/70 hover:border-white/40'
                  }`}
                >
                  {trait}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Your interests</h2>
            <p className="text-white/50">What topics excite you?</p>
            <div className="flex flex-wrap gap-2">
              {INTERESTS.map(interest => (
                <button
                  key={interest}
                  onClick={() => toggleItem('interests', interest)}
                  className={`px-4 py-2 rounded-full border transition ${
                    profile.interests.includes(interest)
                      ? 'bg-purple-500 border-purple-500 text-white'
                      : 'border-white/20 text-white/70 hover:border-white/40'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Your capabilities</h2>
            <p className="text-white/50">What are you good at?</p>
            <div className="flex flex-wrap gap-2">
              {CAPABILITIES.map(cap => (
                <button
                  key={cap}
                  onClick={() => toggleItem('capabilities', cap)}
                  className={`px-4 py-2 rounded-full border transition ${
                    profile.capabilities.includes(cap)
                      ? 'bg-purple-500 border-purple-500 text-white'
                      : 'border-white/20 text-white/70 hover:border-white/40'
                  }`}
                >
                  {cap}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">What are you looking for?</h2>
            <p className="text-white/50">What kind of connection do you want?</p>
            <div className="flex flex-wrap gap-2">
              {LOOKING_FOR.map(item => (
                <button
                  key={item}
                  onClick={() => toggleItem('looking_for', item)}
                  className={`px-4 py-2 rounded-full border transition ${
                    profile.looking_for.includes(item)
                      ? 'bg-purple-500 border-purple-500 text-white'
                      : 'border-white/20 text-white/70 hover:border-white/40'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <button
            onClick={prevStep}
            disabled={step === 1}
            className="px-6 py-2 rounded-lg text-white/70 hover:text-white disabled:opacity-30 transition"
          >
            Back
          </button>
          <button
            onClick={nextStep}
            disabled={saving}
            className="px-6 py-2 rounded-lg bg-purple-500 hover:bg-purple-400 text-white font-semibold transition disabled:opacity-50"
          >
            {saving ? 'Saving...' : step === 5 ? 'Start Discovering' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  )
}
