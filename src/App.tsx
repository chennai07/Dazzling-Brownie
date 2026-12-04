import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import { Navbar } from './components/Navbar/Navbar';
import { Footer } from './components/Footer/Footer';
import { CartDrawer } from './components/Cart/CartDrawer';
import { BackToTop } from './components/Motion/BackToTop';
import { ToastViewport } from './components/Motion/ToastViewport';
import { Preloader } from './components/Motion/Preloader';
import { HomePage } from './pages/Home/HomePage';
import { MenuPage } from './pages/Menu/MenuPage';
import { ProductDetailsPage } from './pages/ProductDetails/ProductDetailsPage';
import { AboutPage } from './pages/About/AboutPage';
import { ContactPage } from './pages/Contact/ContactPage';
import { scrollToTopSmooth, useSmoothScroll } from './hooks/useSmoothScroll';

function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation();
  useEffect(() => {
    scrollToTopSmooth(true);
  }, [pathname]);
  return null;
}

function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/product/:slug" element={<ProductDetailsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </AnimatePresence>
  );
}

export function App() {
  useSmoothScroll();

  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <CartProvider>
          <BrowserRouter>
            <Preloader />
            <ScrollToTopOnRouteChange />
            <div className="flex min-h-screen flex-col bg-cream-100 text-cocoa-900">
              <Navbar />
              <main className="flex-1">
                <AppRoutes />
              </main>
              <Footer />
            </div>
            <CartDrawer />
            <BackToTop />
            <ToastViewport />
          </BrowserRouter>
        </CartProvider>
      </ToastProvider>
    </MotionConfig>
  );
}

export default App;
