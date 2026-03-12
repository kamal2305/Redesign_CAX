import React, { useEffect, Suspense, lazy } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  useLocation 
} from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';
import DesignAssistant from './components/DesignAssistant';
import ErrorBoundary from './components/ErrorBoundary';

// Base path for GitHub Pages deployment
const basename = import.meta.env.BASE_URL;

// Lazy load page components for better performance
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));

// Loading component
const PageLoader: React.FC = () => (
  <div className="flex min-h-screen items-center justify-center bg-cream dark:bg-background-dark">
    <div className="text-center">
      <div className="perspective-scene relative mx-auto w-fit animate-tilt-pan">
        <div className="depth-card rounded-[30px] border border-charcoal/10 bg-white p-5 shadow-[0_24px_60px_rgba(3,7,24,0.12)] dark:border-white/10 dark:bg-surface-dark">
          <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 bg-primary/10 rounded-full animate-pulse"></div>
        </div>
      </div>
      <p className="mt-6 text-sm font-medium uppercase tracking-[0.24em] text-charcoal/60 dark:text-cream/60">Loading...</p>
    </div>
  </div>
);

// Scroll to top on route change. useLocation must be used within a Router context.
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <Router basename={basename}>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <div className="flex-grow">
            <ErrorBoundary>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/gallery" element={<Gallery />} />
                  <Route path="/project/:id" element={<ProjectDetail />} />
                  <Route path="/contact" element={<Contact />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </div>
          <Footer />
          <ThemeToggle />
          <DesignAssistant />
        </div>
      </Router>
    </ErrorBoundary>
  );
};

export default App;
