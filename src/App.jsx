import { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import LogoIntro from './components/LogoIntro';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Highlights from './components/Highlights/Highlights';
import WaterActivitiesTeaser from './components/WaterActivitiesTeaser/WaterActivitiesTeaser';
import Packages from './components/Packages/Packages';
import Rooms from './components/Rooms/Rooms';
import Dining from './components/Dining/Dining';
import Gallery from './components/Gallery/Gallery';
import Reviews from './components/Reviews/Reviews';
import Enquiry from './components/Enquiry/Enquiry';
import Footer from './components/Footer/Footer';
import palakaLogo from './assets/palaka-logo.svg';
import WaterActivitiesPage from './pages/WaterActivitiesPage/WaterActivitiesPage';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [introActive, setIntroActive] = useState(() => {
    // Skip intro if landing directly on water-activities
    if (typeof window !== 'undefined') {
      const p = window.location.pathname.toLowerCase();
      const h = window.location.hash.toLowerCase();
      if (p.includes('water-activit') || h.includes('water-activit')) {
        return false;
      }
    }
    return true;
  });

  const lenisRef = useRef(null);
  const transitionTimersRef = useRef([]);
  const [transitionState, setTransitionState] = useState({
    phase: 'idle', // 'idle' | 'entering' | 'exiting'
    target: 'water-activities',
  });

  // Client-side route state: 'home' | 'water-activities'
  const [currentRoute, setCurrentRoute] = useState(() => {
    if (typeof window !== 'undefined') {
      const p = window.location.pathname.toLowerCase();
      const h = window.location.hash.toLowerCase();
      if (p.includes('water-activit') || h.includes('water-activit')) {
        return 'water-activities';
      }
    }
    return 'home';
  });

  useEffect(() => {
    return () => {
      transitionTimersRef.current.forEach((t) => clearTimeout(t));
    };
  }, []);

  // Update document title & meta description per route for SEO
  useEffect(() => {
    const descEl = document.querySelector('meta[name="description"]');
    if (currentRoute === 'water-activities') {
      document.title = 'Water Sports & Boating | Palaka Resorts near Hassan & Holenarasipura';
      if (descEl) {
        descEl.setAttribute(
          'content',
          'Enjoy Speed Boat (₹200), Kayaking (₹200), Bumper Ride (₹300), Banana Boat (₹350), and Complimentary Cruise Boat rides at Sri Ramadevara Dam backwaters, Palaka Resorts near Hassan.'
        );
      }
    } else {
      document.title = 'Palaka Resorts & Water Sports | Waterfront Resort near Hassan & Holenarasipura';
      if (descEl) {
        descEl.setAttribute(
          'content',
          'Palaka Resorts and Water Sports at Sri Ramadevara Dam, Kattebelaguli, Holenarasipura near Hassan, Karnataka. Overnight stay ₹2,499 + GST with all meals, swimming pool, rain dance, bonfire with music, and water sports.'
        );
      }
    }
  }, [currentRoute]);

  // Listen for browser Back / Forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const p = window.location.pathname.toLowerCase();
      const h = window.location.hash.toLowerCase();
      if (p.includes('water-activit') || h.includes('water-activit')) {
        setCurrentRoute('water-activities');
      } else {
        setCurrentRoute('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const runRouteTransition = (targetRoute, urlPath) => {
    transitionTimersRef.current.forEach((t) => clearTimeout(t));
    transitionTimersRef.current = [];

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCurrentRoute(targetRoute);
      window.history.pushState(null, '', urlPath);
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      return;
    }

    setTransitionState({ phase: 'entering', target: targetRoute });

    const swapTimer = setTimeout(() => {
      setCurrentRoute(targetRoute);
      window.history.pushState(null, '', urlPath);
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { immediate: true });
      }
      ScrollTrigger.refresh();
      setTransitionState({ phase: 'exiting', target: targetRoute });
    }, 340);

    const doneTimer = setTimeout(() => {
      setTransitionState((prev) => ({ ...prev, phase: 'idle' }));
    }, 820);

    transitionTimersRef.current = [swapTimer, doneTimer];
  };

  // Navigation functions with smooth curtain transition
  const navigateToWaterActivities = () => {
    if (currentRoute === 'water-activities') return;
    runRouteTransition('water-activities', '/water-activities');
  };

  const navigateToHome = () => {
    if (currentRoute === 'home') return;
    runRouteTransition('home', '/');
  };

  // Initialize Lenis smooth scroll synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;
    window.__lenis = lenis;

    // Sync Lenis scroll with ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.__lenis = null;
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
    };
  }, []);

  const handleIntroComplete = () => {
    setIntroActive(false);
  };

  return (
    <div className="palaka-resort-app">
      {/* 1. Logo Intro: 4-layer stacked SVG clip-path animation */}
      {introActive && (
        <LogoIntro onComplete={handleIntroComplete} />
      )}

      {/* 2. Sticky Navbar with Blur & Mobile Hamburger */}
      <Navbar
        currentRoute={currentRoute}
        onNavigateToHome={navigateToHome}
      />

      {currentRoute === 'water-activities' ? (
        /* Dedicated Full Water Activities Page */
        <main id="main-content">
          <WaterActivitiesPage onBackToHome={navigateToHome} />
        </main>
      ) : (
        /* Standard Resort Homepage */
        <main id="main-content">
          {/* 3. Hero Section (Landscape Aerial + Parallax) */}
          <Hero />

          {/* 4. About / Welcome Section with Animated Counters */}
          <About />

          {/* 5. Highlights (Desktop Pinned + Mobile Stacked) */}
          <Highlights />

          {/* 6. Water Activities Showcase Teaser (No Prices Shown) */}
          <WaterActivitiesTeaser onExploreMore={navigateToWaterActivities} />

          {/* 7. Packages with WhatsApp Enquiry */}
          <Packages />

          {/* 8. Rooms (Accommodations) */}
          <Rooms />

          {/* 9. Uniform 4:5 Photo Gallery (Visual Chronicle) with Lightbox */}
          <Gallery />

          {/* 10. Dining Strip with Full-Width Parallax */}
          <Dining />

          {/* 11. Reviews Carousel with Gold Stars */}
          <Reviews />

          {/* 12. Reservation Enquiry Strip */}
          <Enquiry />
        </main>
      )}

      {/* 13. Footer with Map & Socials */}
      <Footer
        currentRoute={currentRoute}
        onNavigateToHome={navigateToHome}
      />

      {/* Smooth Route Transition Curtain */}
      {transitionState.phase !== 'idle' && (
        <div
          className={`page-transition-curtain ${
            transitionState.phase === 'entering' ? 'curtain-entering' : 'curtain-exiting'
          }`}
          aria-hidden="true"
        >
          <div className="curtain-inner">
            <img src={palakaLogo} alt="" className="curtain-logo" />
            <span className="curtain-eyebrow">
              {transitionState.target === 'water-activities'
                ? 'Sri Ramadevara Backwaters'
                : 'Palaka Resorts'}
            </span>
            <p className="curtain-title">
              {transitionState.target === 'water-activities'
                ? 'Water Sports & Adventures'
                : 'Sanctuary Homepage'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
