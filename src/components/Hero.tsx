import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { destinations } from '../data/destinations';
import { useDynamicColor } from '../hooks/useDynamicColor';
import { cn } from '../lib/utils';
import { useState, useEffect } from 'react';

interface HeroProps {
  activeIndex: number;
  setActiveIndex: (index: number) => void;
  darkMode: boolean;
}

export function Hero({ activeIndex, setActiveIndex, darkMode }: HeroProps) {
  const currentDest = destinations[activeIndex];
  
  // Update dynamic color based on the hero image
  useDynamicColor(currentDest.image, currentDest.fallbackColor);

  // Auto-slide functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % destinations.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [setActiveIndex]);

  // Parallax Effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const translateX = useTransform(springX, [-0.5, 0.5], ['-3%', '3%']);
  const translateY = useTransform(springY, [-0.5, 0.5], ['-3%', '3%']);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set((clientX / innerWidth) - 0.5);
    mouseY.set((clientY / innerHeight) - 0.5);
  };

  return (
    <section 
      className="relative w-full h-[100dvh] overflow-hidden bg-black flex items-center justify-center transition-colors duration-500"
      onMouseMove={handleMouseMove}
    >
      
      {/* Background Videos */}
      <motion.video
        style={{ x: translateX, y: translateY }}
        src="https://file.garden/aiUZiQ_VOCn5P8Oe/Water_garden_with_lemon_slice_202606172109.mp4"
        autoPlay
        loop
        muted
        playsInline
        className={cn(
          "absolute inset-0 w-full h-[100dvh] object-cover pointer-events-none transition-opacity duration-1000 scale-110",
          darkMode ? "opacity-0" : "opacity-100"
        )}
      />
      <motion.video
        style={{ x: translateX, y: translateY }}
        src="https://file.garden/aiUZiQ_VOCn5P8Oe/Water_garden_with_lemon_slice_202606172109%20(1).mp4"
        autoPlay
        loop
        muted
        playsInline
        className={cn(
          "absolute inset-0 w-full h-[100dvh] object-cover pointer-events-none transition-opacity duration-1000 scale-110",
          darkMode ? "opacity-100" : "opacity-0"
        )}
      />

      {/* Depth of Field Blur at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-48 backdrop-blur-md z-10 pointer-events-none" style={{ maskImage: 'linear-gradient(to top, rgba(0,0,0,1), rgba(0,0,0,0))', WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1), rgba(0,0,0,0))' }} />

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto flex flex-col items-center mt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentDest.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <span className="text-[var(--color-accent)] font-semibold tracking-widest uppercase text-sm mb-4 transition-colors duration-500">
              {currentDest.name}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-[var(--foreground)] mb-6 tracking-tight leading-tight transition-colors duration-500">
              {currentDest.title}
            </h1>
            <p className="text-lg md:text-xl text-[var(--foreground)]/80 max-w-2xl mb-10 font-light transition-colors duration-500">
              {currentDest.description}
            </p>
          </motion.div>
        </AnimatePresence>

        <motion.a 
          href="#pricing"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="group flex items-center gap-2 bg-[var(--color-accent)] text-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-500 hover:scale-105 hover:shadow-[0_0_20px_var(--color-accent-light)]"
        >
          Explore Journey
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </motion.a>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-12 left-0 right-0 z-20 flex justify-center gap-3">
        {destinations.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={cn(
              "w-12 h-1 rounded-full transition-all duration-300",
              i === activeIndex ? "bg-[var(--color-accent)]" : "bg-[var(--foreground)]/30 hover:bg-[var(--foreground)]/50"
            )}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
