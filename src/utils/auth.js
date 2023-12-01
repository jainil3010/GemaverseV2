// utils/auth.js
export async function checkServerSideAuth(context) {
  const res = await fetch("http://localhost:7000/auth/check-session", {
    credentials: "include",
    headers: {
      Cookie: context.req.headers.cookie || "",
    },
  });

  const data = await res.json();

  if (!data.authenticated) {
    return {
      redirect: {
        destination: "/",
        permanent: false,
      },
    };
  }

  return { props: { authenticated: true, user: data.user || null } };
}
