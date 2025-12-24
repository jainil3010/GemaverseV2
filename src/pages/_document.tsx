import { Html, Head, Main, NextScript } from "next/document";

const scriptContent = `
  function isInWebView() {
    var userAgent = navigator.userAgent || navigator.vendor || window.opera;
    return (userAgent.indexOf('Instagram') > -1 || userAgent.indexOf('FBAN') > -1 || userAgent.indexOf('FBAV') > -1);
  }

   if (isInWebView()) {
    alert('Please open this link in your browser for authentication: https://gemaverse.in');
    
    // Ensure the body is visible
    document.body.style.display = 'block';

    // Create a div element
    var div = document.createElement('div');
    div.style.position = 'fixed';
    div.style.top = '0';
    div.style.left = '0';
    div.style.width = '100%';
    div.style.height = '100%';
    div.style.backgroundColor = 'white';
    div.style.zIndex = '10000';
    div.style.display = 'flex';
    div.style.justifyContent = 'center';
    div.style.alignItems = 'center';
    div.style.flexDirection = 'column';

    // Create a message element
    var message = document.createElement('div');
    message.style.marginBottom = '20px';
    message.innerText = 'Please open this link in your browser for authentication:';
    
    // Create a button element
    var button = document.createElement('button');
    button.innerText = 'Open in Browser';
    button.style.padding = '10px 20px';
    button.style.backgroundColor = '#007bff';
    button.style.color = '#fff';
    button.style.border = 'none';
    button.style.borderRadius = '5px';
    button.style.cursor = 'pointer';

    // Add click event to the button to open the link in a new tab
    button.onclick = function() {
      var a = document.createElement('a');
      a.href = 'https://gemaverse.in';
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.click();
    };

    // Create a copy link button
    var copyButton = document.createElement('button');
    copyButton.innerText = 'Copy Link';
    copyButton.style.padding = '10px 20px';
    copyButton.style.marginTop = '10px';
    copyButton.style.backgroundColor = '#28a745';
    copyButton.style.color = '#fff';
    copyButton.style.border = 'none';
    copyButton.style.borderRadius = '5px';
    copyButton.style.cursor = 'pointer';

    // Add click event to copy the link to clipboard
    // copyButton.onclick = function() {
    //   navigator.clipboard.writeText('https://gemaverse.in').then(function() {
    //     alert('Link copied to clipboard. Please paste it in your browser.');
    //   });
    // };

    // Append message and buttons to the div
    div.appendChild(message);
    div.appendChild(button);
    // div.appendChild(copyButton);

    // Append the div to the body
    document.body.appendChild(div);
  }
`;

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="application-name" content="Gemaverse" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Gemaverse" />
        <meta name="description" content="Compete in Challenge" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-config" content="/icons/browserconfig.xml" />
        <meta name="msapplication-TileColor" content="#2B5797" />
        <meta name="msapplication-tap-highlight" content="no" />
        <meta name="theme-color" content="#000000" />

        <link rel="apple-touch-icon" href="/icons/touch-icon-iphone.png" />
        <link rel="apple-touch-icon" sizes="152x152" href="/icons/touch-icon-ipad.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/touch-icon-iphone-retina.png" />
        <link rel="apple-touch-icon" sizes="167x167" href="/icons/touch-icon-ipad-retina.png" />

        <link rel="icon" type="image/png" sizes="32x32" href="/icons/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icons/favicon-16x16.png" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="mask-icon" href="/icons/safari-pinned-tab.svg" color="#5bbad5" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Roboto:300,400,500&display=optional" />
        <script src="https://cdn.jsdelivr.net/npm/heatmap.js@2.0.5/build/heatmap.min.js"></script>

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Gemaverse" />
        <meta name="twitter:description" content="Compete in Challenge" />
        <meta name="twitter:creator" content="@DavidWShadow" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Gemaverse" />
        <meta property="og:description" content="Compete in Challenge" />
        <meta property="og:site_name" content="Gemaverse" />
        <meta property="og:url" content="https://gemaverse.in" />

        {typeof window !== "undefined" && window.location.hostname.includes("13.233.105.179") && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=G-86W7HEDWK0`}></script>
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
      </Head>
      <body>
        <Main />
        <NextScript />
        <script id="detect-webview" dangerouslySetInnerHTML={{ __html: scriptContent }} />
      </body>
    </Html>
  );
}
