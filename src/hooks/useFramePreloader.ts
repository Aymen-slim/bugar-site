import { useCallback, useEffect, useRef, useState } from 'react';
import { getFrameUrl, SEQUENCE_MANIFEST } from '../data/sequenceManifest';

interface FramePreloaderResult {
  firstFrameReady: boolean;
  progress: number;
  loadedCount: number;
  totalFrames: number;
  getBestFrame: (targetIndex: number) => HTMLImageElement | null;
}

export function useFramePreloader(enabled: boolean): FramePreloaderResult {
  const totalFrames = SEQUENCE_MANIFEST.frameCount;
  const framesRef = useRef<(HTMLImageElement | null)[]>(new Array(totalFrames).fill(null));
  const [firstFrameReady, setFirstFrameReady] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    const frames = framesRef.current;

    const loadOne = (idx: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled || frames[idx]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (!cancelled) {
            frames[idx] = img;
            setLoadedCount((c) => c + 1);
            if (idx === 0) setFirstFrameReady(true);
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = getFrameUrl(idx);
      });

    async function runProgressiveLoad() {
      // Tier 1: Frame 0 immediately so hero renders instantaneously
      await loadOne(0);
      if (cancelled) return;

      // Tier 2: Stride-6 skeleton keyframes across the full sequence
      const skeleton: number[] = [];
      const rest: number[] = [];
      for (let i = 1; i < totalFrames; i++) {
        if (i % 6 === 0 || i === totalFrames - 1) {
          skeleton.push(i);
        } else {
          rest.push(i);
        }
      }

      const loadBatched = async (indices: number[], concurrency: number) => {
        let cursor = 0;
        const workers = Array.from({ length: Math.min(concurrency, indices.length) }, async () => {
          while (!cancelled && cursor < indices.length) {
            const nextIdx = indices[cursor++];
            await loadOne(nextIdx);
          }
        });
        await Promise.all(workers);
      };

      await loadBatched(skeleton, 6);
      if (cancelled) return;

      // Tier 3: Fill all remaining in-between frames cleanly in background
      await loadBatched(rest, 8);
    }

    runProgressiveLoad();

    return () => {
      cancelled = true;
    };
  }, [enabled, totalFrames]);

  const getBestFrame = useCallback(
    (targetIndex: number): HTMLImageElement | null => {
      const frames = framesRef.current;
      const clamped = Math.max(0, Math.min(totalFrames - 1, Math.round(targetIndex)));
      if (frames[clamped]) return frames[clamped];

      // Nearest already-loaded frame fallback so canvas never flashes blank
      for (let offset = 1; offset < totalFrames; offset++) {
        const down = clamped - offset;
        if (down >= 0 && frames[down]) return frames[down];
        const up = clamped + offset;
        if (up < totalFrames && frames[up]) return frames[up];
      }
      return null;
    },
    [totalFrames],
  );

  return {
    firstFrameReady,
    progress: totalFrames > 0 ? Math.min(100, Math.round((loadedCount / totalFrames) * 100)) : 100,
    loadedCount,
    totalFrames,
    getBestFrame,
  };
}
