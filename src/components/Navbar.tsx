import { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, Compass } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

export function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Destinations', href: '#destinations' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled 
        ? "bg-white/70 dark:bg-black/70 backdrop-blur-md py-4 shadow-sm" 
        : "bg-transparent py-6"
    )}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full bg-[var(--color-accent)] text-white flex items-center justify-center transition-colors duration-500">
            <Compass size={18} className="group-hover:rotate-45 transition-transform duration-300" />
          </div>
          <span className={cn(
            "font-semibold tracking-tight transition-colors duration-300 text-lg",
            "text-[var(--foreground)]",
            !scrolled && "drop-shadow-md"
          )}>
            Aesthetic Travel
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-[var(--color-accent)]",
                  "text-[var(--foreground)]/80 hover:text-[var(--foreground)]",
                  !scrolled && "drop-shadow-sm"
                )}
              >
                {link.name}
              </a>
            ))}
          </div>
          
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className={cn(
              "p-2 rounded-full transition-colors",
              "text-[var(--foreground)] hover:bg-[var(--foreground)]/10",
              scrolled && "bg-[var(--surface)] hover:bg-[var(--border)]"
            )}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className={cn(
              "p-2 rounded-full transition-colors",
              "text-[var(--foreground)] hover:bg-[var(--foreground)]/10",
              scrolled && "bg-[var(--surface)]"
            )}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={cn(
              "p-2 rounded-full transition-colors text-[var(--foreground)] hover:bg-[var(--foreground)]/10"
            )}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[var(--surface)] border-b border-[var(--border)] shadow-lg animate-in slide-in-from-top-4">
          <div className="flex flex-col py-4 px-6 gap-4">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[var(--foreground)] font-medium py-2 border-b border-[var(--border)]/50 last:border-0"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
