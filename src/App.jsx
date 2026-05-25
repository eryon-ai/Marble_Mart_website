import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LazyMotion, domMax } from 'framer-motion';
import MainLayout from '@/layouts/MainLayout';
import AppRoutes from '@/routes/AppRoutes';
import '@/styles/globals.css';

// Create a client for React Query cache management
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // Prevents sudden flashes when clicking back into browser
      staleTime: 5 * 60 * 1000,     // 5 minutes caching
      retry: 1,
    },
  },
});

/**
 * Root Application entry point wrapping routes in providers.
 */
export default function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <LazyMotion features={domMax} strict>
            <MainLayout>
              <AppRoutes />
            </MainLayout>
          </LazyMotion>
        </BrowserRouter>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

