import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { destinations } from '../data/destinations';
import { Check, ChevronRight, Calendar as CalendarIcon, Users, MapPin } from 'lucide-react';
import { cn } from '../lib/utils';

export function Wizard() {
  const [step, setStep] = useState(1);
  
  // Form State
  const [selectedDest, setSelectedDest] = useState(destinations[0].id);
  const [selectedMonth, setSelectedMonth] = useState('October 2026');
  const [pax, setPax] = useState(2);

  const months = ['August 2026', 'September 2026', 'October 2026', 'November 2026'];
  const basePrice = 2450; // Base mock price

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  // Mock Pricing Logic
  const getEstimatedPrice = () => {
    const destMultiplier = selectedDest === 'new-zealand' ? 1.2 : selectedDest === 'montana' ? 1.0 : 0.85;
    const total = basePrice * destMultiplier * pax;
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(total);
  };

  const formatMessage = () => {
    const destName = destinations.find(d => d.id === selectedDest)?.name;
    return encodeURIComponent(`Hello Aesthetic Travel! I'm interested in a trip to ${destName} for ${pax} people in ${selectedMonth}.`);
  };

  return (
    <section id="pricing" className="py-24 md:py-32 px-6 bg-[var(--surface)] border-y border-[var(--border)]">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4">
            Curate Your Journey
          </h2>
          <p className="text-[var(--foreground)]/60 text-lg font-light">
            Get an instant estimate for your next wild escape.
          </p>
        </div>

        {/* Wizard Container bg-background */}
        <div className="bg-[var(--background)] rounded-3xl p-6 md:p-12 shadow-sm border border-[var(--border)]">
          
          {/* Progress Indicators */}
          <div className="flex items-center justify-between mb-12 relative">
            <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-[var(--border)] -z-10 -translate-y-1/2" />
            
            {[
              { num: 1, label: 'Destination', icon: MapPin },
              { num: 2, label: 'Timeline', icon: CalendarIcon },
              { num: 3, label: 'Travelers', icon: Users }
            ].map((s) => {
              const active = step >= s.num;
              const isCurrent = step === s.num;
              return (
                <div key={s.num} className="flex flex-col items-center gap-2 bg-[var(--background)] px-2">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-500",
                    active 
                      ? "bg-[var(--color-accent)] text-white shadow-md shadow-[var(--color-accent-light)]" 
                      : "bg-[var(--surface)] text-[var(--foreground)]/40 border border-[var(--border)]"
                  )}>
                    {active && !isCurrent ? <Check size={18} /> : <s.icon size={18} />}
                  </div>
                  <span className={cn(
                    "text-xs font-semibold tracking-wider uppercase transition-colors",
                    active ? "text-[var(--foreground)]" : "text-[var(--foreground)]/40"
                  )}>
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Form Steps container with AnimatePresence */}
          <div className="min-h-[250px] relative">
            <AnimatePresence mode="wait">
              
              {/* STEP 1: DESTINATION */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-4"
                >
                  <h3 className="text-xl font-medium text-[var(--foreground)] mb-2">Where to?</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {destinations.map(d => (
                      <button
                        key={d.id}
                        onClick={() => setSelectedDest(d.id)}
                        className={cn(
                          "p-4 rounded-xl border text-left transition-all duration-300",
                          selectedDest === d.id 
                            ? "border-[var(--color-accent)] bg-[var(--color-accent-light)]" 
                            : "border-[var(--border)] hover:border-[var(--color-accent)]/50"
                        )}
                      >
                        <div className="font-medium text-[var(--foreground)]">{d.name}</div>
                        <div className="text-sm text-[var(--foreground)]/60 mt-1">{d.title}</div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* STEP 2: TIMELINE */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-4"
                >
                  <h3 className="text-xl font-medium text-[var(--foreground)] mb-2">When are you going?</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {months.map(m => (
                      <button
                        key={m}
                        onClick={() => setSelectedMonth(m)}
                        className={cn(
                          "p-4 rounded-xl border text-center transition-all duration-300",
                          selectedMonth === m
                            ? "border-[var(--color-accent)] bg-[var(--color-accent-light)] text-[var(--color-accent)] font-medium" 
                            : "border-[var(--border)] hover:border-[var(--color-accent)]/50 text-[var(--foreground)]"
                        )}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* STEP 3: PAX & RESULT */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-8"
                >
                  <div>
                    <h3 className="text-xl font-medium text-[var(--foreground)] mb-4">How many travelers?</h3>
                    <div className="flex items-center gap-6">
                      <button 
                        onClick={() => setPax(Math.max(1, pax - 1))}
                        className="w-12 h-12 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--foreground)] hover:border-[var(--color-accent)] transition-colors"
                      >
                        -
                      </button>
                      <span className="text-3xl font-medium text-[var(--foreground)] w-12 text-center">{pax}</span>
                      <button 
                        onClick={() => setPax(pax + 1)}
                        className="w-12 h-12 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--foreground)] hover:border-[var(--color-accent)] transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="bg-[var(--surface)] p-6 rounded-2xl border border-[var(--color-accent)]/20 shadow-sm mt-4">
                    <div className="text-sm text-[var(--foreground)]/60 uppercase tracking-widest font-semibold mb-2">Estimated Price</div>
                    <div className="text-4xl md:text-5xl font-bold text-[var(--color-accent)] mb-6 transition-colors duration-500">
                      {getEstimatedPrice()}
                    </div>
                    
                    <a 
                      href={`https://wa.me/1234567890?text=${formatMessage()}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-[var(--color-accent)] text-white py-4 rounded-xl font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-10 pt-6 border-t border-[var(--border)]">
            {step > 1 ? (
              <button 
                onClick={handlePrev}
                className="px-6 py-3 rounded-xl border border-[var(--border)] font-medium text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors"
              >
                Back
              </button>
            ) : <div />}
            
            {step < 3 && (
              <button 
                onClick={handleNext}
                className="flex items-center gap-2 px-8 py-3 rounded-xl bg-[var(--foreground)] text-[var(--background)] font-medium hover:opacity-90 transition-opacity ml-auto"
              >
                Continue
                <ChevronRight size={18} />
              </button>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
