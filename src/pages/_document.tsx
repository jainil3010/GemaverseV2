import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  const scriptContent = `
    function isInWebView() {
      var userAgent = navigator.userAgent || navigator.vendor || window.opera;
      return (userAgent.indexOf('Instagram') > -1 || userAgent.indexOf('FBAN') > -1 || userAgent.indexOf('FBAV') > -1);
    }

    if (isInWebView()) {
      document.body.innerHTML = '<div style="padding: 20px; text-align: center;">Please open this link in your browser for authentication: <a href="https://gemaverse.in" target="_blank" style="color: blue;">Open in Browser</a></div>';
    }
  `;

  return (
    <Html lang="en">
      <Head>
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width, shrink-to-fit=no, user-scalable=no, viewport-fit=cover"
        />
        <meta name="application-name" content="Gemaverse" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta name="apple-mobile-web-app-title" content="Gemaverse" />
        <meta name="description" content="Compete in Challenge" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-config" content="/icons/browserconfig.xml" />
        <meta name="msapplication-TileColor" content="#2B5797" />
        <meta name="msapplication-tap-highlight" content="no" />
        <meta name="theme-color" content="#000000" />

        <link rel="apple-touch-icon" href="/icons/touch-icon-iphone.png" />
        <link
          rel="apple-touch-icon"
          sizes="152x152"
          href="/icons/touch-icon-ipad.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/icons/touch-icon-iphone-retina.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="167x167"
          href="/icons/touch-icon-ipad-retina.png"
        />

        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/icons/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/icons/favicon-16x16.png"
        />
        <link rel="manifest" href="/manifest.json" />
        <link
          rel="mask-icon"
          href="/icons/safari-pinned-tab.svg"
          color="#5bbad5"
        />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css?family=Roboto:300,400,500"
        />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Gemaverse" />
        <meta name="twitter:description" content="Compete in Challenge" />
        <meta name="twitter:creator" content="@DavidWShadow" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Gemaverse" />
        <meta property="og:description" content="Compete in Challenge" />
        <meta property="og:site_name" content="Gemaverse" />
        <meta property="og:url" content="https://gemaverse.in" />

        {typeof window !== "undefined" &&
          window.location.hostname.includes("13.233.105.179") && (
            <>
              <script
                async
                src={`https://www.googletagmanager.com/gtag/js?id=G-86W7HEDWK0`}
              ></script>
              <script
                dangerouslySetInnerHTML={{
                  __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', 'G-86W7HEDWK0');
                `,
                }}
              ></script>
            </>
          )}
        <script dangerouslySetInnerHTML={{ __html: scriptContent }}></script>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
