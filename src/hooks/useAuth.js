// hooks/useAuth.js
import { useEffect, useState } from "react";
import { useRouter } from "next/router";

const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Your authentication logic here
    fetch("https://api.gemaverse.in/auth/get-user", {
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
        router.push("/");
      });
  }, [router]);

  return isAuthenticated;
};

export default useAuth;
