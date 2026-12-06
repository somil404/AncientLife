import React, { type PropsWithChildren } from 'react';
import { ScrollViewStyleReset, useServerDocumentContext } from 'expo-router/html';

const rawBase = process.env.EXPO_BASE_URL ?? '/AncientLife';
const BASE_PATH = rawBase === '/' ? '' : rawBase.replace(/\/+$/, '');

const responsiveResetCss = `
html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  max-width: 100vw;
  height: 100dvh;
  overflow-x: hidden;
  background-color: #F4EAD5;
  touch-action: manipulation;
  -webkit-text-size-adjust: 100%;
  -webkit-tap-highlight-color: transparent;
}
#root {
  display: flex;
  flex: 1;
  width: 100%;
  height: 100dvh;
  overflow-x: hidden;
}
`;

const swRegisterScript = `
(function() {
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', function() {
    var basePath = ${JSON.stringify(BASE_PATH)};
    var isRepoScope = basePath && (
      location.pathname === basePath ||
      location.pathname.indexOf(basePath + '/') === 0
    );
    var swUrl = isRepoScope ? (basePath + '/sw.js') : './sw.js';
    var regOptions = isRepoScope ? { scope: basePath + '/' } : undefined;
    navigator.serviceWorker.register(swUrl, regOptions).catch(function(err) {
      console.warn('Service worker registration failed:', err);
    });
  });
})();
`;

export default function Root({ children }: PropsWithChildren) {
  const { headNodes, bodyNodes, htmlAttributes, bodyAttributes } =
    useServerDocumentContext();
  const manifestHref = `${BASE_PATH}/manifest.json`;
  const appleIconHref = `${BASE_PATH}/icon-192.png`;

  return (
    <html lang="en" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover"
        />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta name="apple-mobile-web-app-title" content="Ancient Life" />
        <meta name="theme-color" content="#7A2026" />
        <link rel="manifest" href={manifestHref} />
        <link rel="apple-touch-icon" href={appleIconHref} />
        <ScrollViewStyleReset />
        <style dangerouslySetInnerHTML={{ __html: responsiveResetCss }} />
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
        <script dangerouslySetInnerHTML={{ __html: swRegisterScript }} />
      </body>
    </html>
  );
}
