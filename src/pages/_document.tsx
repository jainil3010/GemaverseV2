import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {

  return (
    <Html lang="en">
      <Head >
        {typeof window !== 'undefined' && window.location.hostname.includes("13.233.105.179") && <> <script async src={`https://www.googletagmanager.com/gtag/js?id=G-86W7HEDWK0`}></script>
          <script
            dangerouslySetInnerHTML={{
              __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-86W7HEDWK0');
    `,
            }}
          ></script></>
        }
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
