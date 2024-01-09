export async function checkAuthClientSide() {
  try {
    const res = await fetch("http://localhost:7000/auth/check-session", {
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