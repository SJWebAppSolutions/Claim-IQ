import { Header } from '../header';
import { Footer } from '../footer';
import { Outlet, useLocation } from 'react-router-dom';
import React from 'react';
import { ScrollToTop } from '../scroll-to-top';
import useLayoutController from './layout-controller';
import SetSEODetails from '../seo/seo';
import { getPageSEO, SITE_NAME } from '../../utils/page-seo';

const Layout = () => {
  const { pageData, loading, seo } = useLayoutController();
  const { pathname } = useLocation();

  if (loading) return null;

  // Titles, descriptions and canonical links come from code (utils/page-seo.ts).
  // Shared values such as the social share image still come from the database.
  const page = getPageSEO(pathname);
  const pageSeo = {
    ...seo,
    title: page.title,
    description: page.description,
    ogTitle: page.title,
    ogDescription: page.description,
    ogType: seo.ogType ?? 'website',
    siteName: seo.siteName ?? SITE_NAME,
    canonical: page.canonical,
    ogUrl: page.canonical,
    robots: page.robots ?? 'index, follow',
  };

  return (
    <>
      <SetSEODetails {...pageSeo} />
      <Header pageData={pageData}/>
      <main className="page-content">
        <Outlet />
      </main>
      <Footer pageData={pageData}/>
      <ScrollToTop />
    </>
  );
};

export default React.memo(Layout);
