import { lazy } from 'react';
import './index.css';
const HomePage = lazy(() => import('../site/pages').then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import('../site/pages').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('../site/pages').then((m) => ({ default: m.ContactPage })));
const ServicePage = lazy(() => import('../site/pages').then((m) => ({ default: m.ServicesPage })));
const VerificationPage = lazy(() => import('../site/pages').then((m) => ({ default: m.VerificationPage })));
const BillingPage = lazy(() => import('../site/pages').then((m) => ({ default: m.BillingPage })));
const PostingPage = lazy(() => import('../site/pages').then((m) => ({ default: m.PostingPage })));
const MerchantPage = lazy(() => import('../site/pages').then((m) => ({ default: m.MerchantPage })));
const ReferalAPracticePage = lazy(() => import('../site/pages').then((m) => ({ default: m.ReferPage })));
const OralSurgeryPage = lazy(() => import('../site/pages').then((m) => ({ default: m.OralSurgeryPage })));
const DsoPage = lazy(() => import('../site/pages').then((m) => ({ default: m.DsoPage })));
const PricingPage = lazy(() => import('../site/pages').then((m) => ({ default: m.PricingPage })));
const BlogPage = lazy(() => import('./blog'));
const BlogPostPage = lazy(() => import('./blog/blog-post'));
const TermsPage = lazy(() => import('../site/pages').then((m) => ({ default: m.TermsPage })));
const AccessibilityPage = lazy(() => import('../site/pages').then((m) => ({ default: m.AccessibilityPage })));
const CookieSettingsPage = lazy(() => import('../site/pages').then((m) => ({ default: m.CookieSettingsPage })));
const PrivacyPolicyPage = lazy(() => import('../site/pages').then((m) => ({ default: m.PrivacyPage })));



export { PricingPage, OralSurgeryPage, DsoPage, TermsPage, AccessibilityPage, CookieSettingsPage, HomePage, AboutPage, ContactPage, ServicePage, VerificationPage, BillingPage, PostingPage, MerchantPage, ReferalAPracticePage, BlogPage, BlogPostPage, PrivacyPolicyPage };
