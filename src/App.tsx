// The Bandturan - Rock N Roll Band Website
// PERFORMANCE OPTIMIZED - Reduced animations and blur effects
import { useState, useEffect, lazy, Suspense } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import { HeroSection } from "./components/HeroSection/HeroSection";
import ReactLenis from "lenis/react";
import Dock from "./components/lightswind/dock";
import {
  Home,
  Users,
  Music,
  Calendar,
  Phone,
  Info,
} from "lucide-react";

// Lazy load heavy components for better initial load performance
const AboutSection = lazy(() => import("./components/AboutSection/AboutSection").then(m => ({ default: m.AboutSection })));
const PersonilSection = lazy(() => import("./components/EducationSection/PersonilSection").then(m => ({ default: m.PersonilSection })));
const MusicSection = lazy(() => import("./components/ProjectsSection/MusicSection").then(m => ({ default: m.MusicSection })));
const PerformancesSection = lazy(() => import("./components/CareerSection/PerformancesSection").then(m => ({ default: m.PerformancesSection })));
const ContactSection = lazy(() => import("./components/ContactSection/ContactSection").then(m => ({ default: m.ContactSection })));

// Simple loading fallback - minimal
const SectionLoader = () => (
  <div className="flex items-center justify-center py-20">
    <div className="w-8 h-8 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

function App() {
  const [showDock, setShowDock] = useState(false);

  // Simplified scroll handler - no state tracking of scroll position
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    const handleScroll = () => {
      setShowDock(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        setShowDock(false);
      }, 2000); // Hide dock after 2 seconds of no scroll
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeout);
    };
  }, []);

  // Helper for smooth scroll
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Dock items - Rock Band themed
  const dockItems = [
    {
      icon: <Home size={24} />,
      label: "Home",
      onClick: () => scrollToSection("home"),
    },
    {
      icon: <Info size={24} />,
      label: "Tentang",
      onClick: () => scrollToSection("about"),
    },
    {
      icon: <Users size={24} />,
      label: "Personil",
      onClick: () => scrollToSection("personil"),
    },
    {
      icon: <Music size={24} />,
      label: "Musik",
      onClick: () => scrollToSection("music"),
    },
    {
      icon: <Calendar size={24} />,
      label: "Penampilan",
      onClick: () => scrollToSection("performances"),
    },
    {
      icon: <Phone size={24} />,
      label: "Kontak",
      onClick: () => scrollToSection("contact"),
    },
  ];

  return (
    <div className="bg-background min-h-screen flex items-center justify-center overflow-x-hidden">
      {/* Simple solid background - NO blur effects for performance */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-background via-background to-background/95">
        {/* Simple pattern overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, #dc2626 0px, #dc2626 1px, transparent 1px, transparent 8px)`
          }}
        />
      </div>

      <ReactLenis root options={{ lerp: 0.1, duration: 1.0, smoothWheel: true }}>
        <Header />

        <div
          className="w-full bg-transparent max-w-5xl px-4 my-30
          flex items-center justify-center lg:rounded-3xl"
        >
          <div className="z-10 w-full">
            {/* Home / Hero - Load immediately */}
            <div id="home">
              <HeroSection />
            </div>

            {/* Lazy loaded sections with Suspense */}
            <Suspense fallback={<SectionLoader />}>
              <div id="about">
                <AboutSection />
              </div>
            </Suspense>

            <Suspense fallback={<SectionLoader />}>
              <div id="personil">
                <PersonilSection />
              </div>
            </Suspense>

            <Suspense fallback={<SectionLoader />}>
              <div id="music">
                <MusicSection />
              </div>
            </Suspense>

            <Suspense fallback={<SectionLoader />}>
              <div id="performances">
                <PerformancesSection />
              </div>
            </Suspense>

            <Suspense fallback={<SectionLoader />}>
              <div id="contact">
                <ContactSection />
              </div>
            </Suspense>
          </div>
        </div>

        {/* Dock with simple CSS transition instead of Framer Motion */}
        <div
          className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-[999] transition-all duration-300 ${showDock ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20 pointer-events-none'
            }`}
        >
          <Dock
            items={dockItems}
            position="bottom"
            magnification={60}
            baseItemSize={45}
          />
        </div>
      </ReactLenis>
    </div>
  );
}

export default App;
