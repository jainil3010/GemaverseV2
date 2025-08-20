import { useRouter } from 'next/router';
import { useEffect } from 'react';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export interface User {
  id: string;
  email: string;
  name?: string;
  image?: string;
  // Add other user properties as needed
}

export async function checkAuth(): Promise<User | null> {
  if (typeof window === 'undefined') {
    return null; // Skip during SSR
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
    console.error('Auth check failed:', error);
    return null;
  }
}

export function redirectToGoogleAuth(): void {
  if (typeof window === 'undefined') return;
  
  try {
    // Store the current URL to redirect back after login
    const redirectUrl = window.location.href;
    localStorage.setItem('redirectAfterLogin', redirectUrl);
    
    // Start the OAuth flow
    window.location.href = `${API_BASE_URL}/auth/google`;
  } catch (error) {
    console.error('Error in redirectToGoogleAuth:', error);
    throw error;
  }
}

export function handlePostLogin(): void {
  if (typeof window === 'undefined') return;
  
  try {
    // Check if we have a stored redirect URL
    const redirectUrl = localStorage.getItem('redirectAfterLogin') || '/dashboard';
    localStorage.removeItem('redirectAfterLogin');
    
    // Redirect to the stored URL or dashboard
    window.location.href = redirectUrl;
  } catch (error) {
    console.error('Error in handlePostLogin:', error);
    window.location.href = '/dashboard';
  }
}

export function useAuth(redirectTo = '/dashboard', redirectIfFound = false) {
  const router = useRouter();

  useEffect(() => {
    async function checkUser() {
      const user = await checkAuth();
      
      if (redirectIfFound && user) {
        router.push(redirectTo);
        return;
      }
      
      if (!redirectIfFound && !user) {
        router.push('/');
      }
    }

    checkUser();
  }, [router, redirectTo, redirectIfFound]);

  return { checkAuth };
}
