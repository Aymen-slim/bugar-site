import { ArrowDown, Plus } from 'lucide-react';
import { SCROLL_CHAPTERS } from '../../data/chapters';
import { GAME_DAY_EXTRAS, type MenuItem } from '../../data/menu';

interface StageOverlaysProps {
  panelRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  scrollCueRef: React.RefObject<HTMLDivElement | null>;
  onAddCombo: (item: MenuItem) => void;
  onJumpToLineup: () => void;
}

export function StageOverlays({
  panelRefs,
  scrollCueRef,
  onAddCombo,
  onJumpToLineup,
}: StageOverlaysProps) {
  const comboItem = GAME_DAY_EXTRAS[0];

  return (
    <div className="absolute inset-0 z-10 pointer-events-none select-none">
      {/* 01 / HERO — BUILT LIKE AN ALL-STAR */}
      <div
        ref={(el) => {
          panelRefs.current[0] = el;
        }}
        className="absolute inset-0 flex flex-col justify-between px-5 sm:px-10 lg:px-12 pt-24 pb-8 sm:pt-28 sm:pb-12 will-change-[opacity,transform]"
        style={{ opacity: 1 }}
      >
        <div className="max-w-[1380px] w-full mx-auto flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="max-w-[300px] lg:max-w-[330px] xl:max-w-[370px]">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#C8281D]" />
              <span className="font-mono-tech text-[11px] font-semibold tracking-[0.18em] uppercase text-[#524E48]">
                {SCROLL_CHAPTERS[0].eyebrow}
              </span>
            </div>
            <h1 className="font-display text-[clamp(2.9rem,4.9vw,4.7rem)] text-[#111111] tracking-tight leading-[0.88]">
              BUILT LIKE
              <br />
              AN <span className="text-[#C8281D]">ALL-STAR</span>
            </h1>
          </div>

          <div className="hidden lg:flex flex-col items-end text-right max-w-[260px] pt-1">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111111]">
              SIGNATURE DOUBLE SMASH
            </span>
            <p className="mt-2 text-[13px] leading-relaxed text-[#524E48]">
              {SCROLL_CHAPTERS[0].subcopy}
            </p>
          </div>
        </div>

        <div className="max-w-[1380px] w-full mx-auto flex items-end justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/80 backdrop-blur-md border border-[#DED9CF]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8281D]" />
            <span className="font-mono-tech text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-[#111111]">
              {SCROLL_CHAPTERS[0].statTag}
            </span>
          </div>

          <div
            ref={scrollCueRef}
            className="flex items-center gap-3 will-change-[opacity]"
          >
            <span className="font-mono-tech text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-[#524E48]">
              Scroll to unwrap
            </span>
            <div className="w-[1px] h-9 bg-[#DED9CF] overflow-hidden relative">
              <div className="scroll-cue-bar absolute inset-x-0 top-0 h-1/2 bg-[#C8281D]" />
            </div>
          </div>
        </div>
      </div>

      {/* 02 / ROTATION — SMASHED TO PERFECTION */}
      <div
        ref={(el) => {
          panelRefs.current[1] = el;
        }}
        className="absolute inset-0 flex flex-col justify-between px-5 sm:px-10 lg:px-12 pt-24 pb-10 sm:pt-28 sm:pb-12 will-change-[opacity,transform]"
        style={{ opacity: 0 }}
      >
        <div className="max-w-[1380px] w-full mx-auto flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="max-w-[300px] lg:max-w-[330px] xl:max-w-[370px]">
            <span className="font-mono-tech text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C8281D]">
              {SCROLL_CHAPTERS[1].eyebrow}
            </span>
            <h2 className="mt-2 font-display text-[clamp(2.7rem,4.7vw,4.5rem)] text-[#111111] leading-[0.88]">
              SMASHED TO
              <br />
              PERFECTION
            </h2>
          </div>

          <div className="hidden lg:block max-w-[260px] text-right pt-1">
            <p className="text-[13px] leading-relaxed text-[#524E48]">
              {SCROLL_CHAPTERS[1].subcopy}
            </p>
          </div>
        </div>

        <div className="max-w-[1380px] w-full mx-auto flex items-center justify-between">
          <span className="px-3.5 py-2 rounded-full bg-white/80 backdrop-blur-md border border-[#DED9CF] font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-wider text-[#111111]">
            {SCROLL_CHAPTERS[1].statTag}
          </span>
        </div>
      </div>

      {/* 03 / EXPLODED VIEW — THE STACK */}
      <div
        ref={(el) => {
          panelRefs.current[2] = el;
        }}
        className="absolute inset-x-0 top-0 px-5 sm:px-10 lg:px-12 pt-24 sm:pt-28 will-change-[opacity,transform]"
        style={{ opacity: 0 }}
      >
        <div className="max-w-[1380px] mx-auto">
          <span className="font-mono-tech text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C8281D]">
            {SCROLL_CHAPTERS[2].eyebrow}
          </span>
          <h2 className="mt-1.5 font-display text-[clamp(2.6rem,4.6vw,4.3rem)] text-[#111111] leading-[0.88]">
            THE STACK
          </h2>
        </div>
      </div>

      {/* 04 / COMBO ASSEMBLY — GAME DAY COMBO */}
      <div
        ref={(el) => {
          panelRefs.current[3] = el;
        }}
        className="absolute inset-0 flex flex-col justify-between px-5 sm:px-10 lg:px-12 pt-24 pb-10 sm:pt-28 sm:pb-12 will-change-[opacity,transform]"
        style={{ opacity: 0 }}
      >
        <div className="max-w-[1380px] w-full mx-auto">
          <div className="max-w-md">
            <span className="font-mono-tech text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C8281D]">
              {SCROLL_CHAPTERS[3].eyebrow}
            </span>
            <h2 className="mt-2 font-display text-[clamp(2.7rem,4.8vw,4.6rem)] text-[#111111] leading-[0.88]">
              GAME DAY COMBO
            </h2>
            <p className="mt-2.5 text-[13px] sm:text-sm leading-relaxed text-[#524E48] max-w-sm">
              {SCROLL_CHAPTERS[3].subcopy}
            </p>
          </div>
        </div>

        <div className="max-w-[1380px] w-full mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="px-3.5 py-2 rounded-full bg-white/85 backdrop-blur-md border border-[#DED9CF] font-mono-tech text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-[#111111]">
            {SCROLL_CHAPTERS[3].statTag}
          </div>

          <button
            type="button"
            onClick={() => onAddCombo(comboItem)}
            className="pointer-events-auto btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono-tech text-xs font-medium uppercase tracking-wider cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Combo · $16.50</span>
          </button>
        </div>
      </div>

      {/* 05 / PACKAGING & BOXING — OVERTIME */}
      <div
        ref={(el) => {
          panelRefs.current[4] = el;
        }}
        className="absolute inset-0 flex flex-col justify-between px-5 sm:px-10 lg:px-12 pt-24 pb-10 sm:pt-28 sm:pb-12 will-change-[opacity,transform]"
        style={{ opacity: 0 }}
      >
        <div className="max-w-[1380px] w-full mx-auto">
          <div className="max-w-md">
            <span className="font-mono-tech text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C8281D]">
              {SCROLL_CHAPTERS[4].eyebrow}
            </span>
            <h2 className="mt-2 font-display text-[clamp(3rem,5.2vw,5rem)] text-[#111111] leading-[0.88]">
              OVERTIME
            </h2>
            <p className="mt-2.5 text-[13px] sm:text-sm leading-relaxed text-[#524E48] max-w-sm">
              {SCROLL_CHAPTERS[4].subcopy}
            </p>
          </div>
        </div>

        <div className="max-w-[1380px] w-full mx-auto flex flex-wrap items-center justify-between gap-3">
          <span className="px-3.5 py-2 rounded-full bg-white/85 backdrop-blur-md border border-[#DED9CF] font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-wider text-[#111111]">
            {SCROLL_CHAPTERS[4].statTag}
          </span>

          <button
            type="button"
            onClick={onJumpToLineup}
            className="pointer-events-auto btn-outline inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono-tech text-xs font-medium uppercase tracking-wider cursor-pointer"
          >
            <span>Explore The Lineup</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#C8281D]" />
          </button>
        </div>
      </div>
    </div>
  );
}
