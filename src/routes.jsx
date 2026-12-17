import { lazy } from 'react';
import { Navigate } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';

// The live pages are bundled with the app so they paint in one go (no extra request,
// no footer flashing at the top while a page chunk loads). Other pages load on demand.
import Home from '@/pages/Home';
import PowerTransformer from '@/pages/PowerTransformer';
import ProcessPage from '@/pages/ProcessPage';
import ServicesPage from '@/pages/ServicesPage';
import ServiceDetailPage from '@/pages/ServiceDetailPage';
import ContactPage from '@/pages/ContactPage';
import AboutPage from '@/pages/more/AboutPage';
import InfrastructurePage from '@/pages/more/InfrastructurePage';
import CertificatePage from '@/pages/more/CertificatePage';
import FurnacePage from '@/pages/more/FurnacePage';
import DryPage from '@/pages/more/DryPage';
import DistributionPage from '@/pages/more/DistributionPage';
import GuidelinesPage from '@/pages/more/GuidelinesPage';
import ClientsPage from '@/pages/more/ClientsPage';
import GalleryPage from '@/pages/more/GalleryPage';
import ProjectsPage from '@/pages/more/ProjectsPage';
import LegalPage from '@/pages/more/LegalPage';
import EventsPage from '@/pages/more/EventsPage';
import CareersPage from '@/pages/more/CareersPage';

const Demo2 = lazy(() => import('@/pages/Demo2'));
const NotFound = lazy(() => import('@/pages/NotFound'));

const page = (path, Component, title, extra = {}) => ({ path, element: <Component />, handle: { title, ...extra } });

const routes = [
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <Home />, handle: { title: 'Home' } },
      page('power-transformer', PowerTransformer, 'Power Transformer'),
      page('process', ProcessPage, 'Manufacturing Process'),
      page('services', ServicesPage, 'Services'),
      // one page per service (content in data/servicePages.js); keyed so each opens fresh
      ...[
        ['maintenance', 'Maintenance Services'],
        ['repairs', 'Transformer Repairs'],
        ['amc', 'AMC (Annual Maintenance Contract)'],
      ].map(([slug, title]) => ({ path: `services/${slug}`, element: <ServiceDetailPage key={slug} slug={slug} />, handle: { title } })),
      page('contact', ContactPage, 'Contact Us'),
      page('about-us', AboutPage, 'About Us'),
      page('infrastructure', InfrastructurePage, 'Infrastructure & Facility'),
      page('certificates', CertificatePage, 'Certificates'),
      page('furnace-duty-transformer', FurnacePage, 'Furnace Duty Transformer'),
      page('dry-type-transformer', DryPage, 'Dry Type Transformer'),
      page('distribution-transformer', DistributionPage, 'Distribution Transformer'),
      page('standards-and-guidelines', GuidelinesPage, 'Standard and Guidelines'),
      page('clients', ClientsPage, 'Clients'),
      page('gallery', GalleryPage, 'Product Gallery'),
      page('projects', ProjectsPage, 'Projects'),
      page('events', EventsPage, 'Events'),
      page('careers', CareersPage, 'Careers'),
      { path: 'privacy-policy', element: <LegalPage key="privacy" doc="privacy" />, handle: { title: 'Privacy Policy' } },
      { path: 'terms-and-conditions', element: <LegalPage key="terms" doc="terms" />, handle: { title: 'Terms & Conditions' } },
      // Old demo URL → home
      { path: 'home/corporate', element: <Navigate to="/" replace /> },
      // Duplicate of the home page for trying out variations
      page('demo-2', Demo2, 'Demo 2'),
      // 404
      page('*', NotFound, '404'),
    ],
  },
];

export default routes;
