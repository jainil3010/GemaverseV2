export async function checkAuthClientSide() {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  try {
    const res = await fetch(`${API_BASE_URL}/auth/check-session`, {
      credentials: "include",
    });

    const data = await res.json();

    if (!data.authenticated) {
      return { authenticated: false };
    }

    return { authenticated: true, userId: data.userId || null };
  } catch (error) {
    console.error("Authentication check failed:", error);
    return { authenticated: false };
  }
}
