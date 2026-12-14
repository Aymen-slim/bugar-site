import { ShoppingBag } from 'lucide-react';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
  onJumpToChapter: (progress: number) => void;
  onJumpToLineup: () => void;
}

export function Navbar({
  bagCount,
  onOpenBag,
  onJumpToChapter,
  onJumpToLineup,
}: NavbarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 pt-4 sm:pt-5 pointer-events-none">
      <div className="max-w-[1380px] mx-auto flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onJumpToChapter(0)}
          className="pointer-events-auto group flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/80 backdrop-blur-md border border-[#DED9CF] transition-colors hover:border-[#111111] cursor-pointer"
          aria-label="All Star Burger Home"
        >
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#C8281D] text-white text-[11px] font-display tracking-wider">
            ★
          </span>
          <span className="font-display text-lg sm:text-xl tracking-wide text-[#111111] leading-none pt-0.5">
            ALL STAR BURGER
          </span>
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-[#DED9CF] pointer-events-auto"
        >
          <button
            type="button"
            onClick={() => onJumpToChapter(0.095)}
            className="px-3.5 py-1.5 rounded-full font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[#524E48] hover:text-[#111111] hover:bg-[#EAE6DD]/70 transition-colors cursor-pointer"
          >
            The Sear
          </button>
          <button
            type="button"
            onClick={() => onJumpToChapter(0.40)}
            className="px-3.5 py-1.5 rounded-full font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[#524E48] hover:text-[#111111] hover:bg-[#EAE6DD]/70 transition-colors cursor-pointer"
          >
            The Stack
          </button>
          <button
            type="button"
            onClick={() => onJumpToChapter(0.64)}
            className="px-3.5 py-1.5 rounded-full font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[#524E48] hover:text-[#111111] hover:bg-[#EAE6DD]/70 transition-colors cursor-pointer"
          >
            Combo
          </button>
          <button
            type="button"
            onClick={onJumpToLineup}
            className="px-3.5 py-1.5 rounded-full font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[#524E48] hover:text-[#111111] hover:bg-[#EAE6DD]/70 transition-colors cursor-pointer"
          >
            The Lineup
          </button>
        </nav>

        <button
          type="button"
          onClick={onOpenBag}
          className="pointer-events-auto btn-primary inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full text-xs font-mono-tech font-medium uppercase tracking-wider cursor-pointer"
          aria-label={`Open order bag (${bagCount} items)`}
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Order Bag</span>
          <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-white/20 text-white text-[11px]">
            {bagCount}
          </span>
        </button>
      </div>
    </header>
  );
}
