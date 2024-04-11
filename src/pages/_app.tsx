import "@/styles/globals.css";
import "@/components/dashboard/Animation.css"
import { AppProps } from "next/app";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "../utils/store";
import { Provider } from "react-redux";
import { ChakraProvider } from "@chakra-ui/react";

function App({ Component, pageProps: { session, ...pageProps } }: AppProps) {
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

export default App;
