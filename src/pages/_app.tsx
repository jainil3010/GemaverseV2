import "@/styles/globals.css";
import { AppProps } from "next/app";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "../utils/store";
import { Provider } from "react-redux";
import { ChakraProvider } from "@chakra-ui/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

function App({ Component, pageProps: { session, ...pageProps } }: AppProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    fetch("http://localhost:7000/auth/get-user", {
      method: "GET",
      credentials: "include",
    })
      .then((response) => {
        if (response.ok) {
          return response.json();
        }
        throw new Error("Not authenticated");
      })
      .then((data) => {
        if (data === null) {
          router.push("/");
        }
        setLoading(true);
      })
      .catch((error) => {
        console.error("Error fetching user data:", error);
        setLoading(true);
      });
  }, []);
  if (!loading) {
    return <>Loading...</>;
  } else {
    return (
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <ChakraProvider>
            <Component {...pageProps} />
          </ChakraProvider>
        </PersistGate>
      </Provider>
    );
  }
}

export default App;
