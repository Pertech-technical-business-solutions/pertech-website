import { useContext, useEffect } from 'react'
import { Outlet, useLocation } from "react-router-dom";

// common components
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

// pages:
import Home from "./pages/home/index.jsx"
import ContactUs from './pages/contactUs/index.jsx';
import AboutUs from './pages/aboutUs/index.jsx';
import ServicesPage from './pages/services/index.jsx';
import SiteWorksPage from './pages/siteWorks/index.jsx';
import NotFoundPage from './pages/notFound/index.jsx';

import MyContext from "./config/contextFile.jsx"
import { pages, notFoundPage, pageUrl } from './config/seo'

// scroll to top on route change; on first load of a /page#section link, go to the section
// (clicks on section links are handled by HashLink)
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => { if (!hash) window.scrollTo(0, 0) }, [pathname, hash])
  useEffect(() => {
    if (!window.location.hash) return
    let id = window.location.hash.slice(1)
    try { id = decodeURIComponent(id) } catch { /* keep the raw value */ }
    document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])
  return null
}

// keeps the tab title and search tags right while moving between pages
// (the first load already has them, written by scripts/prerender.js)
function PageMeta() {
  const { pathname } = useLocation()
  const { locale } = useContext(MyContext)
  useEffect(() => {
    const page = pages[pathname]
    const { title, description } = (page || notFoundPage)[locale] || (page || notFoundPage).en
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    if (page) document.querySelector('link[rel="canonical"]')?.setAttribute('href', pageUrl(pathname, locale))
  }, [pathname, locale])
  return null
}

// as we require Header and Footer in every page and we dont wish to recreate them,
// we could introduce our layout component like this:
function Layout(){
    return (
      <>
        <PageMeta />
        <ScrollToTop />
        <Header />
          <main><Outlet /></main> {/* basically the routes as child here */}
        <Footer />
      </>
    );
}

// every page here also needs an entry in src/config/seo.js
const routes = [
  {
    element: <Layout />, // every route will follow this layout
    children:[
      {path:"/",element: <Home />},
      {path:"/contact-us", element: <ContactUs />},
      {path:"/about-us", element: <AboutUs />},
      {path:"/services", element: <ServicesPage />},
      {path:"/site-works", element: <SiteWorksPage />},
      {path:"*", element: <NotFoundPage />},
    ]
  }
]

export default routes
