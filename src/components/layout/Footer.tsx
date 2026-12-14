import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onBackToTop: () => void;
}

export function Footer({ onBackToTop }: FooterProps) {
  return (
    <footer className="relative z-20 bg-[#111111] text-white px-5 sm:px-8 pt-16 pb-12">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-12 border-b border-white/12">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C8281D] font-semibold mb-3">
              COURTSIDE SMASH KITCHEN
            </div>
            <div className="font-display text-[clamp(3.2rem,9vw,7.5rem)] leading-[0.86] tracking-tight">
              ALL STAR BURGER
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-12 font-mono-tech text-xs">
            <div>
              <div className="text-neutral-500 uppercase tracking-widest mb-2">HOURS</div>
              <div className="text-neutral-200 leading-relaxed">
                MON – THU · 11AM – 10PM
                <br />
                FRI – SUN · 11AM – 12AM
              </div>
            </div>
            <div>
              <div className="text-neutral-500 uppercase tracking-widest mb-2">PICKUP COUNTER</div>
              <div className="text-neutral-200 leading-relaxed">
                WEST LOOP DISTRICT
                <br />
                OVERTIME EXPRESS WINDOW
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-tech text-[11px] text-neutral-400 uppercase tracking-wider">
          <div>© {new Date().getFullYear()} ALL STAR BURGER · BUILT LIKE AN ALL-STAR</div>
          <button
            type="button"
            onClick={onBackToTop}
            className="inline-flex items-center gap-2 text-white hover:text-[#C8281D] transition-colors cursor-pointer"
          >
            <span>Rewind Sequence</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
