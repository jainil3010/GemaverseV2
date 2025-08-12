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