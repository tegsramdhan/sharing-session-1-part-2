import { Compass, Instagram, Twitter, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="bg-[var(--background)] pt-20 pb-10 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-[var(--color-accent)] text-white flex items-center justify-center transition-colors duration-500">
                <Compass size={18} />
              </div>
              <span className="font-semibold tracking-tight text-[var(--foreground)] text-lg">
                Aesthetic Travel
              </span>
            </a>
            <p className="text-[var(--foreground)]/60 max-w-sm font-light leading-relaxed">
              Crafting serene, wild, and minimalist journeys to the world's most breathtaking outdoor escapes.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-[var(--foreground)] mb-6 tracking-wide uppercase text-sm">Quick Links</h4>
            <ul className="flex flex-col gap-3 text-[var(--foreground)]/70 font-light">
              <li><a href="#destinations" className="hover:text-[var(--color-accent)] transition-colors">Destinations</a></li>
              <li><a href="#pricing" className="hover:text-[var(--color-accent)] transition-colors">Estimate Price</a></li>
              <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors">Our Philosophy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-[var(--foreground)] mb-6 tracking-wide uppercase text-sm">Connect</h4>
            <div className="flex gap-4 text-[var(--foreground)]/70">
              <a href="#" className="hover:text-[var(--color-accent)] transition-colors p-2 -ml-2 rounded-full hover:bg-[var(--surface)]">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-[var(--color-accent)] transition-colors p-2 rounded-full hover:bg-[var(--surface)]">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-[var(--color-accent)] transition-colors p-2 rounded-full hover:bg-[var(--surface)]">
                <Mail size={20} />
              </a>
            </div>
            <p className="text-sm mt-4 text-[var(--foreground)]/60 font-light">
              hello@aesthetictravel.com
            </p>
          </div>
          
        </div>

        <div className="border-t border-[var(--border)] pt-8 flex flex-col md:flex-row items-center justify-between gap-4 pb-4 md:pb-0">
          <p className="text-sm text-[var(--foreground)]/40 font-light">
            © 2026 Aesthetic Travel. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-[var(--foreground)]/40 font-light">
            <a href="#" className="hover:text-[var(--foreground)] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[var(--foreground)] transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
