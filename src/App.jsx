import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ThemeProvider } from '@/context/ThemeContext';
import { LightboxProvider } from '@/components/ui/Lightbox';
import routes from '@/routes';

const router = createBrowserRouter(routes, { basename: import.meta.env.BASE_URL });

export default function App() {
  return (
    <ThemeProvider>
      <LightboxProvider>
        <RouterProvider router={router} />
      </LightboxProvider>
    </ThemeProvider>
  );
}
