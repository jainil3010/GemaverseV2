import { useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/router";

const useRequireAuth = () => {
    const { data: session } = useSession();
    const router = useRouter();

    useEffect(() => {
        if (!session) {
            router.push("/");
        }
    }, [session, router]);

    return session;
};

export default useRequireAuth;
