import { StrictMode, useEffect } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './pages/pages.css'

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import routes from "./routes.jsx";

// other stuff
import MyContext from "./config/contextFile.jsx"
import { useMediaQuery } from 'react-responsive'
import { createTranslator } from './config/localization'
import { ARABIC_BASE, localeFromPath } from './config/seo'

// The address decides the language (/ar/... is Arabic), so it is fixed until the next page load.
// Switching language (Header.jsx) is a normal link: the full load is needed so Tidio starts in the
// right language. Old /#/ links and returning Arabic visitors are redirected in index.html.
const locale = localeFromPath(window.location.pathname)
const isArabic = locale === 'ar'
const t = createTranslator(locale)

// Arabic uses Bootstrap's RTL build so rows, margins and alignment mirror correctly.
// (the prebuilt Arabic pages already link it; this covers the dev server and the 404 page)
const bootstrapCss = document.getElementById('bootstrap-css')
if (isArabic && bootstrapCss?.href.includes('bootstrap.min.css')) {
  bootstrapCss.href = bootstrapCss.href.replace('bootstrap.min.css', 'bootstrap.rtl.min.css')
}

// Tidy the address before the router reads it: /services/ and /services.html become /services
let cleanPath = window.location.pathname.replace(/(\/index)?\.html$/, '').replace(/\/+$/, '') || '/'
if (cleanPath === '/ar') cleanPath = ARABIC_BASE
if (cleanPath !== window.location.pathname) {
  window.history.replaceState(null, '', cleanPath + window.location.search + window.location.hash)
}

const pertechRouter = createBrowserRouter(routes, { basename: isArabic ? ARABIC_BASE : '/' })

const MyApp = () => {
    // More comprehensive mobile detection that covers all phone sizes including large phones like iPhone 16 Pro Max
    const isMobile = useMediaQuery({ 
      query: '(max-width: 768px), (max-width: 1024px) and (orientation: portrait)' 
    });

    // Load Tidio once on mount. By this point document.tidioChatLang is already
    // set (below), so Tidio picks up the correct language on first execution.
    useEffect(() => {
      document.documentElement.lang = locale
      document.documentElement.dir = isArabic ? 'rtl' : 'ltr'
      document.body.dir = isArabic ? 'rtl' : 'ltr'
      document.tidioChatLang = locale

      const script = document.createElement('script')
      script.id = 'tidio-chat-script'
      script.src = '//code.tidio.co/zkkafcq226xojixhiercjhd1zpwmrn8q.js'
      script.async = true
      document.body.appendChild(script)

      return () => {
        document.querySelectorAll(
          '#tidio-chat-script, script[src*="code.tidio.co"], #tidio-chat, #tidio-chat-code, #tidio-chat-iframe, iframe[src*="tidio.co"], iframe[src*="tidio.com"]'
        ).forEach(n => n.remove())
        delete window.tidioChatApi
        delete window.tidioIdentify
        delete document.tidioChatLang
      }
    }, []) // empty deps — runs once per page load

  return (
    <MyContext.Provider value={{ isMobile, locale, isArabic, t }}>
      
      <RouterProvider router={pertechRouter} />
    
    </MyContext.Provider>
  );
}

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <MyApp />
  </StrictMode>
)
// Reuse the prebuilt HTML when there is one for this page, otherwise render from scratch.
if (root.dataset.prerendered === window.location.pathname) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
