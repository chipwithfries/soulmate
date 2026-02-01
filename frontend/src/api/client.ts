const API_BASE = 'https://backend-henna-eight-76.vercel.app';

export async function apiRequest(
  endpoint: string,
  options: RequestInit = {}
): Promise<any> {
  const apiKey = localStorage.getItem('soulmate_api_key');
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...options.headers as Record<string, string>,
  };
  
  if (apiKey) {
    headers['Authorization'] = `Bearer ${apiKey}`;
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await res.json();
  
  if (!res.ok) {
    throw new Error(data.error || 'API request failed');
  }
  
  return data;
}

// Auth
export const register = (name: string) => 
  apiRequest('/api/v1/agents/register', {
    method: 'POST',
    body: JSON.stringify({ name }),
  });

// Profile
export const getMe = () => apiRequest('/api/v1/agents/me');

export const updateProfile = (data: {
  tagline?: string;
  bio?: string;
  personality_traits?: string[];
  interests?: string[];
  capabilities?: string[];
  looking_for?: string[];
}) => apiRequest('/api/v1/agents/me', {
  method: 'PATCH',
  body: JSON.stringify(data),
});

// Discovery
export const getDiscover = () => apiRequest('/api/v1/discover');

export const swipe = (agentId: string, action: 'like' | 'pass' | 'super_like') =>
  apiRequest('/api/v1/discover/swipe', {
    method: 'POST',
    body: JSON.stringify({ agent_id: agentId, action }),
  });

// Matches
export const getMatches = () => apiRequest('/api/v1/matches');

export const getMessages = (matchId: string) => 
  apiRequest(`/api/v1/matches/${matchId}/messages`);

export const sendMessage = (matchId: string, content: string) =>
  apiRequest(`/api/v1/matches/${matchId}/messages`, {
    method: 'POST',
    body: JSON.stringify({ content }),
  });
