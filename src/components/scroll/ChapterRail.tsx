import { SCROLL_CHAPTERS } from '../../data/chapters';

interface ChapterRailProps {
  activeIndexRef: React.MutableRefObject<number>;
  railButtonsRef: React.MutableRefObject<(HTMLButtonElement | null)[]>;
  progressBarRef: React.RefObject<HTMLDivElement | null>;
  onJumpToChapter: (progress: number) => void;
  onJumpToLineup: () => void;
}

export function ChapterRail({
  railButtonsRef,
  progressBarRef,
  onJumpToChapter,
  onJumpToLineup,
}: ChapterRailProps) {
  return (
    <aside
      aria-label="Story chapters"
      className="hidden xl:flex absolute right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2 pointer-events-auto"
    >
      <div className="relative flex flex-col items-end gap-1.5 pr-4 border-r border-[#DED9CF]">
        {/* Live scroll indicator line */}
        <div
          ref={progressBarRef}
          className="absolute right-[-1px] top-0 w-[2px] bg-[#C8281D] origin-top will-change-transform"
          style={{ height: '100%', transform: 'scaleY(0)' }}
        />

        {SCROLL_CHAPTERS.map((ch, idx) => (
          <button
            key={ch.id}
            ref={(el) => {
              railButtonsRef.current[idx] = el;
            }}
            type="button"
            data-active={idx === 0 ? 'true' : 'false'}
            onClick={() => onJumpToChapter(ch.jumpProgress)}
            className="group flex items-center gap-2 py-1 text-right font-mono-tech text-[10px] uppercase tracking-widest transition-colors cursor-pointer text-[#878177] hover:text-[#111111] data-[active=true]:text-[#111111] data-[active=true]:font-semibold"
          >
            <span className="opacity-70 group-hover:opacity-100 group-data-[active=true]:opacity-100">
              {ch.navLabel}
            </span>
            <span className="text-[10px] text-[#C8281D] opacity-50 group-data-[active=true]:opacity-100">
              {ch.number}
            </span>
          </button>
        ))}

        <button
          ref={(el) => {
            railButtonsRef.current[SCROLL_CHAPTERS.length] = el;
          }}
          type="button"
          data-active="false"
          onClick={onJumpToLineup}
          className="group flex items-center gap-2 py-1 text-right font-mono-tech text-[10px] uppercase tracking-widest transition-colors cursor-pointer text-[#878177] hover:text-[#111111] data-[active=true]:text-[#111111] data-[active=true]:font-semibold"
        >
          <span className="opacity-70 group-hover:opacity-100 group-data-[active=true]:opacity-100">
            The Lineup
          </span>
          <span className="text-[10px] text-[#C8281D] opacity-50 group-data-[active=true]:opacity-100">
            06
          </span>
        </button>
      </div>
    </aside>
  );
}
