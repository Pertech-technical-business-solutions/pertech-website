// Address, title and description of every page. Used by the browser (src/App.jsx) and by
// scripts/prerender.js, which writes one HTML file per page and language plus sitemap.xml.
// English pages live at /services, Arabic ones at /ar/services (Arabic home: /ar/).
export const SITE_URL = 'https://pertech.com.sa';

export const pages = {
  '/': {
    en: {
      title: 'Pertech | Construction, MEP & Fit-Out Contractor in Riyadh',
      description: 'Pertech designs, builds, installs and maintains: construction, interior fit-out, MEP, fire safety, ELV and network infrastructure across Saudi Arabia.',
    },
    ar: {
      title: 'بيرتيك | مقاولات وتشطيبات وأعمال كهروميكانيكية في الرياض',
      description: 'بيرتيك للحلول التقنية وخدمات الأعمال: تصميم وبناء وتركيب وصيانة في جميع أنحاء المملكة العربية السعودية.',
    },
  },
  '/about-us': {
    en: {
      title: 'About Us | Pertech Technical Solutions, Riyadh',
      description: 'Meet Pertech: architects and civil, structural, mechanical and electrical engineers delivering construction, interior and MEP projects in Saudi Arabia.',
    },
    ar: {
      title: 'من نحن | بيرتيك للحلول التقنية، الرياض',
      description: 'تعرّف على بيرتيك: مهندسون معماريون ومدنيون وإنشائيون وميكانيكيون وكهربائيون ينفذون المشاريع في المملكة العربية السعودية.',
    },
  },
  '/services': {
    en: {
      title: 'Services: Construction, MEP, Fire Safety & ELV | Pertech',
      description: 'Construction, interior design and fit-out, HVAC and MEP, fire alarm and smoke control, plumbing, electrical, CCTV, ELV and telecom towers in Saudi Arabia.',
    },
    ar: {
      title: 'خدماتنا: البناء والكهروميكانيك والسلامة من الحريق | بيرتيك',
      description: 'خدمات البناء والتصميم الداخلي والتكييف وإنذار الحريق والسباكة والكهرباء وأنظمة الجهد المنخفض وأبراج الاتصالات في السعودية.',
    },
  },
  '/site-works': {
    en: {
      title: 'Site Works & Project Photos | Pertech',
      description: 'Photos and videos from Pertech project sites in Saudi Arabia. See our work on the ground.',
    },
    ar: {
      title: 'مشاريعنا وصور من مواقع العمل | بيرتيك',
      description: 'صور ومقاطع فيديو من مواقع مشاريع بيرتيك في المملكة العربية السعودية.',
    },
  },
  '/contact-us': {
    en: {
      title: 'Contact Pertech | Get a Quotation in Riyadh',
      description: 'Contact Pertech in Al Malaz, Riyadh for a quotation on construction, fit-out or MEP work. Call +966 57 274 4600 or send us a message.',
    },
    ar: {
      title: 'تواصل مع بيرتيك | احصل على عرض سعر في الرياض',
      description: 'تواصل مع بيرتيك في حي الملز بالرياض للحصول على عرض سعر لأعمال البناء والتشطيب والأعمال الكهروميكانيكية.',
    },
  },
};

export const notFoundPage = {
  en: { title: 'Page not found | Pertech', description: 'This page does not exist or has moved.' },
  ar: { title: 'الصفحة غير موجودة | بيرتيك', description: 'هذه الصفحة غير موجودة أو تم نقلها.' },
};

export const ARABIC_BASE = '/ar/';

// the address decides the language
export const localeFromPath = (pathname) => (/^\/ar(\/|$)/.test(pathname) ? 'ar' : 'en');
export const localizedPath = (path, locale) => (locale === 'ar' ? '/ar' + path : path);
export const pageUrl = (path, locale) => SITE_URL + localizedPath(path, locale);

// Company details in the format Google reads directly (schema.org). Keep the name, address and
// phone the same as on the Google Business Profile.
export const companyData = (locale) => ({
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  '@id': `${SITE_URL}/#company`,
  name: 'Pertech Technical Solutions & Business Services',
  alternateName: ['Pertech', 'بيرتيك', 'بيرتيك للحلول التقنية وخدمات الأعمال'],
  description: pages['/'][locale].description,
  url: pageUrl('/', locale),
  logo: `${SITE_URL}/brand/favicon-512.png`,
  image: `${SITE_URL}/brand/og-image.jpg`,
  telephone: '+966572744600',
  email: 'info@pertech.com.sa',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Office 08, 1st Floor, Building 7021, Abdullah Al-Hamadhani St, Al Malaz',
    addressLocality: 'Riyadh',
    postalCode: '12836',
    addressCountry: 'SA',
  },
  hasMap: 'https://maps.app.goo.gl/Ngp9yrfrA1Yjmaxw7',
  areaServed: { '@type': 'Country', name: 'Saudi Arabia' },
});

// The site's name as Google shows it above each search result (home pages only).
export const websiteData = (locale) => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'Pertech',
  alternateName: ['Pertech Technical Solutions & Business Services', 'بيرتيك', 'pertech.com.sa'],
  url: pageUrl('/', locale),
  inLanguage: locale,
  publisher: { '@id': `${SITE_URL}/#company` },
});
