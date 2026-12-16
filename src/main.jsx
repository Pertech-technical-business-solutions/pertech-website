import { StrictMode, useState, useEffect, useMemo } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './pages/pages.css'

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import routes from "./routes.jsx";

// other stuff
import MyContext from "./config/contextFile.jsx"
import { useMediaQuery } from 'react-responsive'
import { createTranslator, defaultLocale } from './config/localization'


const LOCALE_KEY = 'pertech-locale'
function readStoredLocale() {
  try {
    return localStorage.getItem(LOCALE_KEY) || localStorage.getItem('protech-locale')
  } catch {
    return null
  }
}

// Arabic uses Bootstrap's RTL build so rows, margins and alignment mirror correctly.
if (readStoredLocale() === 'ar') {
  const bootstrapCss = document.getElementById('bootstrap-css')
  if (bootstrapCss) bootstrapCss.href = bootstrapCss.href.replace('bootstrap.min.css', 'bootstrap.rtl.min.css')
}

// Tidy the address before the router reads it:
// - old links (/#/services#Plumbing) go to the new address (/services#Plumbing)
// - /services/ and /services.html become /services
const isOldLink = () => window.location.hash.startsWith('#/')
const newAddress = () => {
  const [path, section] = window.location.hash.replace(/^#\/+/, '').split('#')
  return '/' + path + window.location.search + (section ? '#' + section : '')
}
if (isOldLink()) window.history.replaceState(null, '', newAddress())
const cleanPath = window.location.pathname.replace(/(\/index)?\.html$/, '').replace(/\/+$/, '') || '/'
if (cleanPath !== window.location.pathname) {
  window.history.replaceState(null, '', cleanPath + window.location.search + window.location.hash)
}
// an old link opened while the site is already open only changes the hash
window.addEventListener('hashchange', () => { if (isOldLink()) window.location.replace(newAddress()) })

const pertechRouter = createBrowserRouter(routes)

const MyApp = props => {
    // More comprehensive mobile detection that covers all phone sizes including large phones like iPhone 16 Pro Max
    const isMobile = useMediaQuery({ 
      query: '(max-width: 768px), (max-width: 1024px) and (orientation: portrait)' 
    });

    // locale is read-only from localStorage — changes trigger a full reload
    // ('protech-locale' is the pre-rebrand key — still read so returning visitors keep their language)
    const [locale] = useState(() => readStoredLocale() || defaultLocale)
    const t = useMemo(() => createTranslator(locale), [locale])

    // Changing locale saves to localStorage and reloads the page so Tidio
    // re-initializes from scratch with document.tidioChatLang already set.
    // This is the only reliable way to change Tidio's language — there is no
    // setLanguage API, and in-place script reinjection leaves stale memory state.
    const handleLocaleChange = (newLocale) => {
      try { localStorage.setItem(LOCALE_KEY, newLocale) } catch { /* storage blocked */ }
      window.location.reload()
    }

    // Load Tidio once on mount. By this point document.tidioChatLang is already
    // set (below), so Tidio picks up the correct language on first execution.
    useEffect(() => {
      document.documentElement.classList.remove('prerender-stale') // see index.html
      document.documentElement.lang = locale
      document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
      document.body.dir = locale === 'ar' ? 'rtl' : 'ltr'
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
    <MyContext.Provider value={{ isMobile, locale, setLocale: handleLocaleChange, isArabic: locale === 'ar', t }}>
      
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
// Reuse the prerendered HTML when it is this page in English, otherwise render from scratch.
if (root.dataset.prerendered === window.location.pathname && (readStoredLocale() || defaultLocale) === defaultLocale) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
