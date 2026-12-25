import SiteHeader from '../../site/SiteHeader';
import SiteFooter from '../../site/SiteFooter';
import CookieBanner from '../../site/CookieBanner';
import '../../site/site.css';
import { Outlet, useLocation } from 'react-router-dom';
import React from 'react';
import { ScrollToTop } from '../scroll-to-top';
import useLayoutController from './layout-controller';
import SetSEODetails from '../seo/seo';
import { getPageSEO, SITE_NAME } from '../../utils/page-seo';

const Layout = () => {
  const { seo } = useLayoutController();
  const { pathname } = useLocation();

  // Titles, descriptions and canonical links come from code (utils/page-seo.ts).
  // Shared values such as the social share image still come from the database.
  const page = getPageSEO(pathname);
  const pageSeo = {
    ...seo,
    title: page.title,
    description: page.description,
    ogTitle: page.title,
    ogDescription: page.description,
    ogType: seo?.ogType ?? 'website',
    siteName: seo?.siteName ?? SITE_NAME,
    canonical: page.canonical,
    ogUrl: page.canonical,
    robots: page.robots ?? 'index, follow',
  };

  return (
    <div className="ciq-site">
      <SetSEODetails {...pageSeo} />
      <SiteHeader />
      <main id="main" className="page-content">
        <Outlet />
      </main>
      <SiteFooter />
      <CookieBanner />
      <ScrollToTop />
    </div>
  );
};

export default React.memo(Layout);
