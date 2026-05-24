import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import InfoSections from './components/InfoSections';
import Footer from './components/Footer';
import BackgroundEffects from './components/BackgroundEffects';
import LoadingScreen from './components/LoadingScreen';

const particleBase = [
  { id: 1, size: 'h-40 w-40', left: '8%', top: '18%', delay: 0 },
  { id: 2, size: 'h-72 w-72', left: '74%', top: '14%', delay: 1.2 },
  { id: 3, size: 'h-28 w-28', left: '16%', top: '72%', delay: 0.4 },
  { id: 4, size: 'h-52 w-52', left: '80%', top: '62%', delay: 1.8 },
];

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (event) => {
      setMousePosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const particles = useMemo(() => particleBase, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <AnimatePresence>{isLoading ? <LoadingScreen key="loader" /> : null}</AnimatePresence>

      <motion.div
        className="pointer-events-none fixed inset-0 z-10 hidden md:block"
        animate={{
          background: `radial-gradient(260px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(34,211,238,0.14), transparent 65%)`,
        }}
        transition={{ type: 'tween', ease: 'linear', duration: 0.15 }}
      />

      <BackgroundEffects particles={particles} />
      <Navbar />

      <main className="relative z-20">
        <HeroSection />
        <InfoSections />
      </main>

      <Footer />
    </div>
  );
}

export default App;
