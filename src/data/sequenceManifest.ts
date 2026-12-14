export interface SequenceManifest {
  frameCount: number;
  width: number;
  height: number;
  studioBgHex: string;
  framePathTemplate: string;
  legBoundaries: number[];
  /** Representative frame numbers (1-based) for reduced-motion static chapters */
  chapterFrames: {
    hero: number;
    rotation: number;
    exploded: number;
    combo: number;
    overtime: number;
  };
}

export const SEQUENCE_MANIFEST: SequenceManifest = {
  frameCount: 144,
  width: 1600,
  height: 900,
  studioBgHex: '#F3F3F0',
  framePathTemplate: '/frames/frame_{index}.webp',
  legBoundaries: [0.0, 0.1768, 0.4117, 0.6465, 0.8233, 1.0],
  chapterFrames: {
    hero: 1,
    rotation: 18,
    exploded: 58,
    combo: 94,
    overtime: 144,
  },
};

export function getFrameUrl(frameIndexZeroBased: number): string {
  const clamped = Math.max(0, Math.min(SEQUENCE_MANIFEST.frameCount - 1, frameIndexZeroBased));
  const padded = String(clamped + 1).padStart(4, '0');
  return SEQUENCE_MANIFEST.framePathTemplate.replace('{index}', padded);
}
