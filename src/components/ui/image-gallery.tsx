import { cn } from "../../lib/utils";
import { destinations } from "../../data/destinations";

interface ImageGalleryProps {
  activeIndex: number;
  setActiveIndex: (index: number) => void;
}

export function ImageGallery({ activeIndex, setActiveIndex }: ImageGalleryProps) {
  return (
    <section className="w-full flex flex-col items-center justify-start py-12 md:py-24">
      <div className="max-w-3xl text-center px-4">
        <h2 className="text-3xl md:text-4xl font-semibold text-[var(--foreground)]">World's Wildest Edges</h2>
        <p className="text-sm md:text-base text-[var(--foreground)]/60 mt-4 max-w-2xl mx-auto font-light leading-relaxed">
          A visual collection of our most remote destinations – immerse yourself in untouched nature, vastness, and deep serenity.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-2 h-auto md:h-[500px] w-full max-w-6xl mt-10 px-4">
        {destinations.map((dest, idx) => (
          <div
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={cn(
              "relative group transition-all rounded-lg overflow-hidden h-[300px] md:h-[500px] duration-500 cursor-pointer",
              "w-full flex-grow md:w-56",
              activeIndex === idx ? "md:w-[50%] ring-2 ring-[var(--color-accent)] ring-offset-4 ring-offset-[var(--background)]" : "md:hover:w-[40%]"
            )}
          >
            <img
              className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              src={dest.image}
              alt={dest.title}
            />
            
            <div className={cn(
              "absolute inset-0 transition-colors duration-500",
              activeIndex === idx ? "bg-black/10" : "bg-black/30 group-hover:bg-black/10"
            )} />

            <div className="absolute bottom-6 left-6 right-6 flex flex-col pointer-events-none">
              <span className="text-white/90 text-sm font-semibold tracking-wide uppercase mb-1 drop-shadow-md">
                {dest.name}
              </span>
              <h3 className="text-2xl font-bold text-white transition-colors duration-300 drop-shadow-lg leading-tight">
                {dest.title}
              </h3>
            </div>
            
            {activeIndex === idx && (
              <div className="absolute top-6 right-6 bg-[var(--color-accent)] text-white text-xs px-4 py-1.5 rounded-full font-medium shadow-lg transition-colors duration-500 z-10">
                Active
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
