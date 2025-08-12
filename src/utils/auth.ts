const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export interface User {
  id: string;
  email: string;
  name?: string;
  image?: string;
}

export async function checkAuth(): Promise<User | null> {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    const response = await fetch(`${API_BASE_URL}/auth/get-user`, {
      method: 'GET',
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error('Not authenticated');
    }
    const data = await response.json();
    return data.authenticated ? data.user : null;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Auth check failed:', error);
    return null;
  }
}

export async function checkAuthClientSide(): Promise<{ authenticated: boolean; userId: string | null }>{
  try {
    const res = await fetch(`${API_BASE_URL}/auth/check-session`, {
      credentials: 'include',
    });
    const data = await res.json();
    if (!data.authenticated) {
      return { authenticated: false, userId: null };
    }
    return { authenticated: true, userId: data.userId || null };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Authentication check failed:', error);
    return { authenticated: false, userId: null };
  }
}

export function redirectToGoogleAuth(): void {
  if (typeof window === 'undefined') return;
  try {
    const redirectUrl = window.location.href;
    localStorage.setItem('redirectAfterLogin', redirectUrl);
    window.location.href = `${API_BASE_URL}/auth/google`;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in redirectToGoogleAuth:', error);
    throw error;
  }
}

export function handlePostLogin(): void {
  if (typeof window === 'undefined') return;
  try {
    const redirectUrl = localStorage.getItem('redirectAfterLogin') || '/dashboard';
    localStorage.removeItem('redirectAfterLogin');
    window.location.href = redirectUrl;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in handlePostLogin:', error);
    window.location.href = '/dashboard';
  }
}