import { useState } from 'react';
import { Check, Plus, Flame, ArrowUpRight } from 'lucide-react';
import { GAME_DAY_EXTRAS, LINEUP_BURGERS, type MenuItem } from '../../data/menu';

interface LineupSectionProps {
  onAddToBag: (item: MenuItem) => void;
  bagQuantities: Record<string, number>;
}

export function LineupSection({ onAddToBag, bagQuantities }: LineupSectionProps) {
  const [recentlyAdded, setRecentlyAdded] = useState<string | null>(null);

  const handleAdd = (item: MenuItem) => {
    onAddToBag(item);
    setRecentlyAdded(item.id);
    window.setTimeout(() => {
      setRecentlyAdded((prev) => (prev === item.id ? null : prev));
    }, 950);
  };

  return (
    <section
      id="the-lineup"
      className="relative z-20 bg-[var(--bg-studio)] border-t border-[#DED9CF] pt-24 pb-28 sm:pt-32 sm:pb-36 px-5 sm:px-8"
    >
      <div className="max-w-[1320px] mx-auto">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 border-b border-[#DED9CF]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#C8281D]" />
              <span className="font-mono-tech text-xs font-medium tracking-[0.16em] uppercase text-[#524E48]">
                00:07 – 00:09 · COURT-SIDE MENU
              </span>
            </div>
            <h2 className="font-display text-[clamp(3.6rem,8vw,6.8rem)] text-[#111111] tracking-tight leading-[0.88]">
              THE LINEUP
            </h2>
          </div>

          <div className="max-w-md flex flex-col gap-3">
            <p className="text-base sm:text-[17px] leading-relaxed text-[#524E48]">
              Every patty is ground fresh from prime chuck, smashed to a crispy lace edge on a 450°F
              cast-iron flat-top, and boxed hot to order.
            </p>
            <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] uppercase tracking-wider text-[#878177]">
              <span>100% PRIME CHUCK</span>
              <span aria-hidden="true">·</span>
              <span>BUTTERED BRIOCHE</span>
              <span aria-hidden="true">·</span>
              <span>MADE TO ORDER</span>
            </div>
          </div>
        </div>

        {/* Three Signature Burger Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-12">
          {LINEUP_BURGERS.map((burger) => {
            const qty = bagQuantities[burger.id] ?? 0;
            const justAdded = recentlyAdded === burger.id;

            return (
              <article
                key={burger.id}
                className="menu-card group flex flex-col rounded-2xl bg-white border border-[#DED9CF] overflow-hidden"
              >
                {/* Studio Photo Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-studio)] border-b border-[#EAE6DD]">
                  <img
                    src={burger.image}
                    alt={burger.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm border border-[#DED9CF] font-mono-tech text-[10px] font-semibold tracking-wider text-[#111111]">
                      {burger.code}
                    </span>
                    {burger.badge && (
                      <span className="px-2.5 py-1 rounded-full bg-[#C8281D] text-white font-mono-tech text-[10px] font-semibold tracking-wider">
                        {burger.badge}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-col flex-1 p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-3xl sm:text-[2.1rem] text-[#111111] leading-[0.95]">
                        {burger.name}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-[#C8281D]">{burger.tagline}</p>
                    </div>
                    <span className="font-mono-tech text-lg font-semibold text-[#111111] shrink-0">
                      ${burger.price.toFixed(2)}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#524E48] flex-1">
                    {burger.description}
                  </p>

                  {/* Ingredient Specs */}
                  <div className="mt-5 pt-4 border-t border-[#EFECE5] flex flex-wrap gap-1.5">
                    {burger.ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="px-2.5 py-1 rounded-md bg-[var(--bg-studio)] font-mono-tech text-[10px] uppercase tracking-wide text-[#524E48]"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>

                  {/* Specs + Action */}
                  <div className="mt-6 flex items-center justify-between gap-3">
                    <div className="font-mono-tech text-[11px] text-[#878177] uppercase tracking-wider">
                      <div>{burger.pattySpec}</div>
                      <div>{burger.calories}</div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAdd(burger)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-mono-tech text-xs font-medium uppercase tracking-wider transition-all cursor-pointer ${
                        justAdded
                          ? 'bg-[#166534] text-white'
                          : 'btn-primary'
                      }`}
                    >
                      {justAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add{qty > 0 ? ` (${qty})` : ''}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Game Day Combo + Sides Editorial Strip */}
        <div className="mt-14 pt-12 border-t border-[#DED9CF]">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#C8281D]" />
              <h3 className="font-display text-2xl sm:text-3xl text-[#111111]">
                GAME DAY COMBO &amp; SIDES
              </h3>
            </div>
            <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#878177] hidden sm:inline">
              BOXED TOGETHER IN OVERTIME PACKAGING
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {GAME_DAY_EXTRAS.map((extra) => {
              const qty = bagQuantities[extra.id] ?? 0;
              const justAdded = recentlyAdded === extra.id;
              const isCombo = extra.category === 'combo';

              return (
                <div
                  key={extra.id}
                  className={`flex flex-col justify-between p-6 rounded-2xl border transition-colors ${
                    isCombo
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-white text-[#111111] border-[#DED9CF] hover:border-[#b9b2a4]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`font-mono-tech text-[10px] font-semibold uppercase tracking-widest ${
                          isCombo ? 'text-[#F59E0B]' : 'text-[#C8281D]'
                        }`}
                      >
                        {extra.code}
                      </span>
                      <span className="font-mono-tech text-base font-semibold">
                        ${extra.price.toFixed(2)}
                      </span>
                    </div>
                    <h4 className="font-display text-2xl tracking-wide">{extra.name}</h4>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isCombo ? 'text-neutral-300' : 'text-[#524E48]'
                      }`}
                    >
                      {extra.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-current/10 flex items-center justify-between gap-3">
                    <span
                      className={`font-mono-tech text-[10px] uppercase tracking-wider ${
                        isCombo ? 'text-neutral-400' : 'text-[#878177]'
                      }`}
                    >
                      {extra.pattySpec}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAdd(extra)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-mono-tech text-[11px] font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                        justAdded
                          ? 'bg-[#166534] text-white'
                          : isCombo
                            ? 'bg-[#C8281D] text-white hover:bg-[#e13125]'
                            : 'bg-[#111111] text-white hover:bg-[#C8281D]'
                      }`}
                    >
                      {justAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <span>Add{qty > 0 ? ` (${qty})` : ''}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
