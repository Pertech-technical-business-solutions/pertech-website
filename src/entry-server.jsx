// Build-time only: renders a page to HTML for scripts/prerender.js.
import { renderToString } from 'react-dom/server'
import { StaticRouter, useRoutes } from 'react-router-dom'
import MyContext from './config/contextFile.jsx'
import { createTranslator, defaultLocale } from './config/localization'
import routes from './routes.jsx'

export { pages, notFoundPage, pageUrl, SITE_URL } from './config/seo'

const Pages = () => useRoutes(routes)
const t = createTranslator(defaultLocale)

export function render(path) {
  return renderToString(
    <MyContext.Provider value={{ isMobile: false, locale: defaultLocale, setLocale: () => {}, isArabic: false, t }}>
      <StaticRouter location={path}><Pages /></StaticRouter>
    </MyContext.Provider>
  )
}
