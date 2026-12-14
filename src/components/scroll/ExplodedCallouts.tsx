import { STACK_CALLOUTS } from '../../data/chapters';

interface ExplodedCalloutsProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  svgLinesRef: React.MutableRefObject<(SVGPathElement | null)[]>;
  labelNodesRef: React.MutableRefObject<(HTMLDivElement | null)[]>;
}

/**
 * Architectural callout overlay pinned directly to the drawn 16:9 canvas image box
 * via CSS vars (--img-x, --img-y, --img-w, --img-h) updated by ScrollCanvasStage.
 */
export function ExplodedCallouts({
  containerRef,
  svgLinesRef,
  labelNodesRef,
}: ExplodedCalloutsProps) {
  return (
    <div
      ref={containerRef}
      className="absolute pointer-events-none will-change-[opacity]"
      style={{
        left: 'var(--img-x, 0px)',
        top: 'var(--img-y, 0px)',
        width: 'var(--img-w, 100%)',
        height: 'var(--img-h, 100%)',
        opacity: 0,
      }}
    >
      {/* Desktop SVG leader lines in normalized 1600x900 viewBox */}
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="none"
        className="hidden md:block absolute inset-0 w-full h-full overflow-visible"
        aria-hidden="true"
      >
        {STACK_CALLOUTS.map((item, idx) => {
          const ax = Math.round(item.anchorX * 1600);
          const ay = Math.round(item.anchorY * 900);
          const ly = Math.round(item.labelY * 900);
          const isLeft = item.side === 'left';
          const elbowX = isLeft ? ax - 70 : ax + 70;
          const endX = isLeft ? 345 : 1190;
          const d = `M ${ax} ${ay} L ${elbowX} ${ly} L ${endX} ${ly}`;

          return (
            <g key={item.id}>
              <path
                ref={(el) => {
                  svgLinesRef.current[idx] = el;
                }}
                d={d}
                fill="none"
                stroke="#111111"
                strokeWidth="1.5"
                strokeOpacity="0.65"
                strokeDasharray="600"
                strokeDashoffset="600"
              />
              <circle cx={ax} cy={ay} r="4.5" fill="#C8281D" />
              <circle cx={ax} cy={ay} r="9" fill="none" stroke="#C8281D" strokeWidth="1.2" strokeOpacity="0.4" />
            </g>
          );
        })}
      </svg>

      {/* Desktop Positioned Callout Cards */}
      <div className="hidden md:block absolute inset-0">
        {STACK_CALLOUTS.map((item, idx) => {
          const isLeft = item.side === 'left';
          return (
            <div
              key={item.id}
              ref={(el) => {
                labelNodesRef.current[idx] = el;
              }}
              className={`absolute -translate-y-1/2 max-w-[220px] lg:max-w-[245px] ${
                isLeft ? 'text-right pr-3' : 'text-left pl-3'
              }`}
              style={{
                top: `${item.labelY * 100}%`,
                left: isLeft ? '2.5%' : undefined,
                right: isLeft ? undefined : '7.5%',
                opacity: 0,
              }}
            >
              <div
                className={`inline-flex items-center gap-2 font-mono-tech text-[10px] font-semibold tracking-widest uppercase text-[#C8281D] ${
                  isLeft ? 'flex-row-reverse' : ''
                }`}
              >
                <span>{item.index}</span>
                <span className="w-3 h-[1px] bg-[#C8281D]/50" />
                <span className="text-[#111111]">{item.label}</span>
              </div>
              <p className="mt-1 text-xs leading-snug text-[#524E48] font-medium">
                {item.detail}
              </p>
            </div>
          );
        })}
      </div>

      {/* Compact Mobile Ingredient Legend Strip */}
      <div className="md:hidden fixed left-4 right-4 bottom-6 grid grid-cols-2 gap-2 px-3 py-3 rounded-xl bg-white/88 backdrop-blur-md border border-[#DED9CF]">
        {STACK_CALLOUTS.map((item) => (
          <div key={item.id} className="flex items-start gap-1.5">
            <span className="font-mono-tech text-[9px] font-semibold text-[#C8281D] pt-0.5">
              {item.index}
            </span>
            <div className="min-w-0">
              <div className="font-mono-tech text-[10px] font-semibold text-[#111111] truncate">
                {item.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
