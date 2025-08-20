import "@/styles/globals.css";
import "@/styles/Animation.css";
import "react-datepicker/dist/react-datepicker.css";
import { AppProps } from "next/app";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "../utils/store";
import { Provider } from "react-redux";
import { ChakraProvider } from "@chakra-ui/react";
import Head from "next/head";
import { useEffect } from "react";
import { useRouter } from "next/router";
import DashboardLayout from "@/components/layouts/DashboardLayout";

interface WindowWithWorkbox extends Window {
  workbox?: {
    register(): Promise<void>;
  }
}

function App({ Component, pageProps: { session, ...pageProps } }: AppProps) {

  useEffect(() => {
    const windowWithWorkbox = window as WindowWithWorkbox;
    if ('serviceWorker' in navigator && windowWithWorkbox.workbox !== undefined) {
      windowWithWorkbox.workbox.register().then(() => {
        console.log('[PWA] Service Worker registered successfully.');
      }).catch((error: Error) => {
        console.error('[PWA] Service Worker registration failed:', error);
      });
    } else {
      console.log('[PWA] Workbox is not available.');
    }
  }, []);

  const router = useRouter();
  const isDashboardRoute = router.pathname.startsWith("/dashboard");

  return (
    <>
      <Head>
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width, shrink-to-fit=no, user-scalable=no, viewport-fit=cover"
        />
      </Head>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <ChakraProvider>
            {isDashboardRoute ? (
              <DashboardLayout>
                <Component {...pageProps} />
              </DashboardLayout>
            ) : (
              <Component {...pageProps} />
            )}
          </ChakraProvider>
        </PersistGate>
      </Provider>
    </>
  );
}

export default App;
