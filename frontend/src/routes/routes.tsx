import { Routes, Route } from 'react-router-dom';

import {
  HomePage,
  AboutPage,
  ContactPage,
  ServicePage,
  VerificationPage,
  BillingPage,
  PostingPage,
  MerchantPage,
  ReferalAPracticePage,
  BlogPage,
  BlogPostPage,
  PrivacyPolicyPage,
  TermsPage,
  AccessibilityPage,
  CookieSettingsPage,
  OralSurgeryPage,
  DsoPage,
  PricingPage
} from '../pages';
import { Layout } from '../components/layout';
import NotFoundPage from '../pages/404';

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="about-us" element={<AboutPage />} />
        <Route path="contact-us" element={<ContactPage />} />
        <Route path="services" element={<ServicePage />} />
        <Route path="services/insurance-verification" element={<VerificationPage />} />
        <Route path="services/dental-insurance-billing" element={<BillingPage />} />
        <Route path="services/claims-posting" element={<PostingPage />} />
        <Route path="services/merchant-processing" element={<MerchantPage />} />
        <Route path="services/oral-surgery-billing" element={<OralSurgeryPage />} />
        <Route path="services/dso-group-practices" element={<DsoPage />} />
        <Route path="refer-practice" element={<ReferalAPracticePage />} />
        <Route path="blog" element={<BlogPage />} />
        <Route path="blog/:slug" element={<BlogPostPage />} />
        <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="terms-of-use" element={<TermsPage />} />
        <Route path="accessibility" element={<AccessibilityPage />} />
        <Route path="cookie-settings" element={<CookieSettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
