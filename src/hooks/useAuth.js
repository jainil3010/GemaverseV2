// hooks/useAuth.js
import { useEffect, useState } from "react";
import { useRouter } from "next/router";

const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  useEffect(() => {
    // Your authentication logic here
    fetch(`${API_BASE_URL}/auth/get-user`, {
      method: "GET",
      credentials: "include",
    })
      .then((response) => {
        if (response.ok) {
          setIsAuthenticated(true);
        } else {
          throw new Error("Not authenticated");
        }
      })
      .catch(() => {
        // router.push("/");
      });
  }, [router]);

  return isAuthenticated;
};

export default useAuth;
