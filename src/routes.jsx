import { lazy } from 'react';
import { Navigate } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';

// The five live pages are bundled with the app so they paint in one go (no extra request,
// no footer flashing at the top while a page chunk loads). Other pages load on demand.
import Home from '@/pages/Home';
import PowerTransformer from '@/pages/PowerTransformer';
import ProcessPage from '@/pages/ProcessPage';
import ServicesPage from '@/pages/ServicesPage';
import ContactPage from '@/pages/ContactPage';

const Demo2 = lazy(() => import('@/pages/Demo2'));
const NotFound = lazy(() => import('@/pages/NotFound'));

const page = (path, Component, title, extra = {}) => ({ path, element: <Component />, handle: { title, ...extra } });

// Other inner pages (Company, other Products, Clients, Gallery, Careers) will be added here as they are built.
const routes = [
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <Home />, handle: { title: 'Home' } },
      page('power-transformer', PowerTransformer, 'Power Transformer'),
      page('process', ProcessPage, 'Manufacturing Process'),
      page('services', ServicesPage, 'Services'),
      page('contact', ContactPage, 'Contact Us'),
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
