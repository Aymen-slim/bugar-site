import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { SCROLL_CHAPTERS, STACK_CALLOUTS } from '../../data/chapters';
import { getFrameUrl, SEQUENCE_MANIFEST } from '../../data/sequenceManifest';
import type { MenuItem } from '../../data/menu';
import { useFramePreloader } from '../../hooks/useFramePreloader';
import { ChapterRail } from './ChapterRail';
import { ExplodedCallouts } from './ExplodedCallouts';
import { StageOverlays } from './StageOverlays';

gsap.registerPlugin(ScrollTrigger);

export interface ScrollStageController {
  jumpToProgress: (progress: number) => void;
  jumpToLineup: () => void;
  scrollToTop: () => void;
}

interface ScrollCanvasStageProps {
  onControllerReady: (ctrl: ScrollStageController) => void;
  onAddCombo: (item: MenuItem) => void;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothWindow(progress: number, start: number, end: number, fadeLen = 0.045): number {
  if (progress <= start - fadeLen || progress >= end + fadeLen) return 0;
  if (start === 0 && progress <= end - fadeLen) return 1;
  if (progress < start + fadeLen) {
    return clamp01((progress - (start - fadeLen)) / (fadeLen * 2));
  }
  if (progress > end - fadeLen) {
    return clamp01((end + fadeLen - progress) / (fadeLen * 2));
  }
  return 1;
}

export function ScrollCanvasStage({
  onControllerReady,
  onAddCombo,
}: ScrollCanvasStageProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollCueRef = useRef<HTMLDivElement | null>(null);
  const calloutBoxRef = useRef<HTMLDivElement | null>(null);
  const svgLinesRef = useRef<(SVGPathElement | null)[]>([]);
  const labelNodesRef = useRef<(HTMLDivElement | null)[]>([]);
  const railButtonsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const activeIndexRef = useRef<number>(0);
  const currentFrameIdxRef = useRef<number>(-1);
  const progressRef = useRef<number>(0);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const { firstFrameReady, progress: loadProgress, getBestFrame, totalFrames } =
    useFramePreloader(!reducedMotion);

  const drawFrame = useCallback(
    (frameIndex: number, force = false) => {
      const canvas = canvasRef.current;
      const sticky = stickyRef.current;
      if (!canvas || !sticky) return;

      const intIdx = Math.max(0, Math.min(totalFrames - 1, Math.round(frameIndex)));
      const img = getBestFrame(intIdx);
      if (!img) return;
      if (!force && currentFrameIdxRef.current === intIdx) return;

      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vw = sticky.clientWidth;
      const vh = sticky.clientHeight;
      if (vw === 0 || vh === 0) return;

      const targetW = Math.round(vw * dpr);
      const targetH = Math.round(vh * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Seamless studio sweep fill
      ctx.fillStyle = SEQUENCE_MANIFEST.studioBgHex;
      ctx.fillRect(0, 0, vw, vh);

      const iw = img.naturalWidth || SEQUENCE_MANIFEST.width;
      const ih = img.naturalHeight || SEQUENCE_MANIFEST.height;
      const aspect = vw / vh;

      // Smart framing: crisp studio contain with architectural breathing room for headlines & callouts
      let scale: number;
      if (aspect >= 1.25) {
        scale = Math.min(vw / iw, vh / ih) * 0.86;
      } else {
        scale = Math.min((vw * 1.04) / iw, (vh * 0.62) / ih);
      }

      const drawW = iw * scale;
      const drawH = ih * scale;
      const drawX = (vw - drawW) / 2;
      const drawY = (vh - drawH) / 2 + (aspect < 1.25 ? vh * 0.04 : vh * 0.035);

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      ctx.restore();

      // Sync exact drawn image bounds to CSS custom properties for pixel-accurate Exploded View SVG callouts
      sticky.style.setProperty('--img-x', `${drawX}px`);
      sticky.style.setProperty('--img-y', `${drawY}px`);
      sticky.style.setProperty('--img-w', `${drawW}px`);
      sticky.style.setProperty('--img-h', `${drawH}px`);

      currentFrameIdxRef.current = intIdx;
    },
    [getBestFrame, totalFrames],
  );

  const applyOverlays = useCallback((p: number) => {
    // 1. Update each chapter panel opacity + gentle vertical slide directly on DOM nodes
    SCROLL_CHAPTERS.forEach((ch, idx) => {
      const node = panelRefs.current[idx];
      if (!node) return;

      let alpha: number;
      if (idx === 0) {
        alpha = p < 0.045 ? 1 : clamp01((0.075 - p) / 0.03);
      } else if (idx === SCROLL_CHAPTERS.length - 1) {
        alpha = smoothWindow(p, ch.start, 1.03, 0.032);
      } else {
        alpha = smoothWindow(p, ch.start, ch.end, 0.024);
      }

      const yOffset = (1 - alpha) * (p < ch.peak ? 18 : -14);
      node.style.opacity = alpha.toFixed(3);
      node.style.transform = `translate3d(0, ${yOffset.toFixed(1)}px, 0)`;
      node.style.visibility = alpha > 0.01 ? 'visible' : 'hidden';
    });

    // 2. Hero scroll cue fades out quickly on first trackpad nudge
    if (scrollCueRef.current) {
      const cueAlpha = clamp01(1 - p / 0.065);
      scrollCueRef.current.style.opacity = cueAlpha.toFixed(3);
    }

    // 3. Exploded View architectural SVG leader lines & callout labels (Chapter 3)
    const expChapter = SCROLL_CHAPTERS[2];
    const expAlpha = smoothWindow(p, expChapter.start + 0.015, expChapter.end - 0.015, 0.035);
    if (calloutBoxRef.current) {
      calloutBoxRef.current.style.opacity = expAlpha.toFixed(3);
      calloutBoxRef.current.style.visibility = expAlpha > 0.01 ? 'visible' : 'hidden';
    }

    if (expAlpha > 0.01) {
      const localP = clamp01((p - expChapter.start) / (expChapter.end - expChapter.start));
      STACK_CALLOUTS.forEach((_, idx) => {
        const staggerStart = idx * 0.045;
        const drawProgress = clamp01((localP - staggerStart) / 0.22);
        const pathEl = svgLinesRef.current[idx];
        if (pathEl) {
          const len = 600;
          pathEl.style.strokeDashoffset = `${(len * (1 - drawProgress)).toFixed(1)}`;
        }
        const labelEl = labelNodesRef.current[idx];
        if (labelEl) {
          const labelAlpha = clamp01((localP - (staggerStart + 0.06)) / 0.16);
          labelEl.style.opacity = labelAlpha.toFixed(3);
        }
      });
    }

    // 4. Update right-side chapter rail bar and active dot without React rerenders
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleY(${clamp01(p).toFixed(4)})`;
    }

    let activeIdx = 0;
    for (let i = 0; i < SCROLL_CHAPTERS.length; i++) {
      if (p >= SCROLL_CHAPTERS[i].start - 0.01) activeIdx = i;
    }
    if (p >= 0.995) activeIdx = SCROLL_CHAPTERS.length;

    if (activeIdx !== activeIndexRef.current) {
      activeIndexRef.current = activeIdx;
      railButtonsRef.current.forEach((btn, i) => {
        if (btn) btn.dataset.active = i === activeIdx ? 'true' : 'false';
      });
    }
  }, []);

  // Draw Frame 0 as soon as it arrives
  useEffect(() => {
    if (firstFrameReady && !reducedMotion) {
      drawFrame(progressRef.current * (totalFrames - 1), true);
    }
  }, [firstFrameReady, reducedMotion, drawFrame, totalFrames]);

  // Lenis + GSAP ScrollTrigger coupling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;

    const onLenisScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onLenisScroll);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    const jumpToProgress = (targetProgress: number) => {
      const track = trackRef.current;
      if (!track) return;
      const scrollable = Math.max(0, track.offsetHeight - window.innerHeight);
      const targetY = track.offsetTop + scrollable * clamp01(targetProgress);
      lenis.scrollTo(targetY, { duration: 1.25 });
    };

    const jumpToLineup = () => {
      const el = document.getElementById('the-lineup');
      if (el) {
        lenis.scrollTo(el, { duration: 1.2 });
      }
    };

    const scrollToTop = () => {
      lenis.scrollTo(0, { duration: 1.3 });
    };

    onControllerReady({ jumpToProgress, jumpToLineup, scrollToTop });

    let st: ScrollTrigger | null = null;
    if (!reducedMotion && trackRef.current) {
      st = ScrollTrigger.create({
        trigger: trackRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          drawFrame(self.progress * (totalFrames - 1));
          applyOverlays(self.progress);
        },
      });
      applyOverlays(0);
    }

    // Handle width / orientation resize cleanly (ignore touch URL-bar height jitter)
    let lastWidth = window.innerWidth;
    const onResize = () => {
      const nextWidth = window.innerWidth;
      if (Math.abs(nextWidth - lastWidth) > 2 || window.matchMedia('(pointer: fine)').matches) {
        lastWidth = nextWidth;
        drawFrame(progressRef.current * (totalFrames - 1), true);
        ScrollTrigger.refresh();
      }
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('resize', onResize);
      st?.kill();
      gsap.ticker.remove(tickerFn);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion, drawFrame, applyOverlays, totalFrames, onControllerReady]);

  // Accessible static chapter fallback when prefers-reduced-motion is enabled
  if (reducedMotion) {
    const staticPosters = [
      SEQUENCE_MANIFEST.chapterFrames.hero,
      SEQUENCE_MANIFEST.chapterFrames.rotation,
      SEQUENCE_MANIFEST.chapterFrames.exploded,
      SEQUENCE_MANIFEST.chapterFrames.combo,
      SEQUENCE_MANIFEST.chapterFrames.overtime,
    ];

    return (
      <section className="pt-28 pb-16 px-5 sm:px-8 max-w-[1280px] mx-auto space-y-16">
        {SCROLL_CHAPTERS.map((ch, idx) => (
          <article
            key={ch.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-14 border-b border-[#DED9CF]"
          >
            <div className="lg:col-span-5 space-y-3">
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#C8281D]">
                {ch.eyebrow}
              </span>
              <h2 className="font-display text-5xl sm:text-6xl text-[#111111] leading-[0.9]">
                {ch.headline}
              </h2>
              <p className="text-base text-[#524E48] leading-relaxed">{ch.subcopy}</p>
              <div className="font-mono-tech text-xs text-[#878177] uppercase tracking-wider pt-2">
                {ch.statTag}
              </div>
            </div>
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#DED9CF] bg-[var(--bg-studio)]">
              <img
                src={getFrameUrl(staticPosters[idx] - 1)}
                alt={ch.headline}
                className="w-full h-auto object-cover"
              />
            </div>
          </article>
        ))}
      </section>
    );
  }

  return (
    <section
      ref={trackRef}
      aria-label="All Star Burger interactive scroll sequence"
      className="relative w-full h-[460vh] md:h-[560vh] bg-[var(--bg-studio)]"
    >
      {/* Sticky full-viewport stage */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[var(--bg-studio)]"
      >
        {/* Instant first-frame CSS poster behind canvas so first paint is never blank */}
        {!firstFrameReady && (
          <img
            src={getFrameUrl(0)}
            alt="All Star Burger on white wrapping sheet"
            className="absolute inset-0 w-full h-full object-contain pointer-events-none"
          />
        )}

        {/* Imperative HiDPI Scrubbing Canvas */}
        <canvas
          ref={canvasRef}
          className="block w-full h-full"
          aria-hidden="true"
        />

        {/* Soft perimeter vignette matched to studio background */}
        <div className="canvas-edge-vignette absolute inset-0" />

        {/* Subtle progressive preload hairline bar at bottom edge while frames hydrate */}
        {loadProgress < 100 && (
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#DED9CF]/50 z-30"
          >
            <div
              className="h-full bg-[#C8281D] transition-[width] duration-200"
              style={{ width: `${loadProgress}%` }}
            />
          </div>
        )}

        {/* Exploded View Architectural SVG Callouts */}
        <ExplodedCallouts
          containerRef={calloutBoxRef}
          svgLinesRef={svgLinesRef}
          labelNodesRef={labelNodesRef}
        />

        {/* Synchronized Chapter Headlines & Metadata */}
        <StageOverlays
          panelRefs={panelRefs}
          scrollCueRef={scrollCueRef}
          onAddCombo={onAddCombo}
          onJumpToLineup={() => {
            const el = document.getElementById('the-lineup');
            if (el) lenisRef.current?.scrollTo(el, { duration: 1.2 });
          }}
        />

        {/* Right-Edge Chapter Navigation Rail — lives inside sticky stage so it cleanly glides away before The Lineup */}
        <ChapterRail
          activeIndexRef={activeIndexRef}
          railButtonsRef={railButtonsRef}
          progressBarRef={progressBarRef}
          onJumpToChapter={(p) => {
            const track = trackRef.current;
            if (!track) return;
            const scrollable = Math.max(0, track.offsetHeight - window.innerHeight);
            lenisRef.current?.scrollTo(track.offsetTop + scrollable * clamp01(p), { duration: 1.2 });
          }}
          onJumpToLineup={() => {
            const el = document.getElementById('the-lineup');
            if (el) lenisRef.current?.scrollTo(el, { duration: 1.2 });
          }}
        />
      </div>
    </section>
  );
}
