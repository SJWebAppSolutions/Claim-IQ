import { Header } from '../header';
import { Footer } from '../footer';
import { Outlet } from 'react-router-dom';
import React from 'react';
import { ScrollToTop } from '../scroll-to-top';
import useLayoutController from './layout-controller';
import SetSEODetails from '../seo/seo';

const Layout = () => {
  const { pageData, loading, seo } = useLayoutController();

  if (loading) return null;

  return (
    <>
      <SetSEODetails {...seo} />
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
