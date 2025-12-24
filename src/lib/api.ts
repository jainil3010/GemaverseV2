export interface AnalysisResult {
  status: number;
  success: boolean;
  message?: string;
  domain: string;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function apiFetch<T = any>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`, init);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}

export async function apiFetchVoid(path: string, init?: RequestInit): Promise<void> {
  const res = await fetch(`${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`, init);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
}

export async function getCurrentUser(): Promise<any | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/get-user`, {
      method: "GET",
      credentials: "include",
    });
    if (!response.ok) return null;
    return await response.json();
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error fetching current user:", error);
    return null;
  }
}

export async function validateWebsite(domain: string): Promise<AnalysisResult> {
  const response = await fetch(`${API_BASE_URL}/websitechecker/validate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ domain }),
  });
  return response.json();
}

// Valorant Post Analysis API
export type PostAnalysisResponse = {
  status: 'pending' | 'completed' | 'failed' | 'not_found';
  content?: any;
  schemaVersion?: string;
  updatedAt?: string;
  raw?: { matchData?: any; puuid?: string | null; mapImage?: string | null };
};

export async function fetchPostAnalysis(matchId: string, userId?: string): Promise<PostAnalysisResponse> {
  const url = new URL(`${API_BASE_URL}/valorant-post-analysis/${encodeURIComponent(matchId)}`);
  if (userId) url.searchParams.set('userId', userId);
  const res = await fetch(url.toString(), { method: 'GET', credentials: 'include' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function triggerPostAnalysis(matchId: string, userId?: string): Promise<{ status: 'pending' }>{
  const res = await fetch(`${API_BASE_URL}/valorant-post-analysis/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ matchId, userId }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// Valorant content (agents, maps, abilities) from our backend cache
export async function fetchValorantContent(locale: string = 'en-US'): Promise<any> {
  const url = new URL(`${API_BASE_URL}/valorant-content`);
  if (locale) url.searchParams.set('locale', locale);
  const res = await fetch(url.toString(), { method: 'GET', credentials: 'include' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}