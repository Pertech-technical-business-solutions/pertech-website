// Build-time only: renders a page to HTML for scripts/prerender.js.
import { renderToString } from 'react-dom/server'
import { StaticRouter, useRoutes } from 'react-router-dom'
import MyContext from './config/contextFile.jsx'
import { createTranslator } from './config/localization'
import routes from './routes.jsx'

import { ARABIC_BASE, localizedPath } from './config/seo'

export { pages, notFoundPage, pageUrl, localizedPath, companyData, websiteData } from './config/seo'

const Pages = () => useRoutes(routes)

export function render(path, locale) {
  const isArabic = locale === 'ar'
  return renderToString(
    <MyContext.Provider value={{ isMobile: false, locale, isArabic, t: createTranslator(locale) }}>
      <StaticRouter basename={isArabic ? ARABIC_BASE : '/'} location={localizedPath(path, locale)}><Pages /></StaticRouter>
    </MyContext.Provider>
  )
}
