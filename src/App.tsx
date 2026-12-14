import { useCallback, useMemo, useRef, useState } from 'react';
import type { MenuItem } from './data/menu';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { LineupSection } from './components/menu/LineupSection';
import { OrderDrawer, type BagLine } from './components/menu/OrderDrawer';
import {
  ScrollCanvasStage,
  type ScrollStageController,
} from './components/scroll/ScrollCanvasStage';

export function App() {
  const [bagLines, setBagLines] = useState<BagLine[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const controllerRef = useRef<ScrollStageController | null>(null);

  const handleControllerReady = useCallback((ctrl: ScrollStageController) => {
    controllerRef.current = ctrl;
  }, []);

  const handleAddToBag = useCallback((item: MenuItem) => {
    setBagLines((prev) => {
      const existing = prev.find((line) => line.item.id === item.id);
      if (existing) {
        return prev.map((line) =>
          line.item.id === item.id ? { ...line, quantity: line.quantity + 1 } : line,
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  }, []);

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setBagLines((prev) =>
      prev
        .map((line) =>
          line.item.id === id ? { ...line, quantity: line.quantity + delta } : line,
        )
        .filter((line) => line.quantity > 0),
    );
  }, []);

  const handleClearBag = useCallback(() => {
    setBagLines([]);
  }, []);

  const bagCount = useMemo(
    () => bagLines.reduce((sum, l) => sum + l.quantity, 0),
    [bagLines],
  );

  const bagQuantities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const l of bagLines) map[l.item.id] = l.quantity;
    return map;
  }, [bagLines]);

  return (
    <div className="min-h-screen bg-[var(--bg-studio)] text-[var(--ink-primary)]">
      <Navbar
        bagCount={bagCount}
        onOpenBag={() => setDrawerOpen(true)}
        onJumpToChapter={(p) => controllerRef.current?.jumpToProgress(p)}
        onJumpToLineup={() => controllerRef.current?.jumpToLineup()}
      />

      <main>
        <ScrollCanvasStage
          onControllerReady={handleControllerReady}
          onAddCombo={handleAddToBag}
        />

        <LineupSection
          onAddToBag={handleAddToBag}
          bagQuantities={bagQuantities}
        />
      </main>

      <Footer onBackToTop={() => controllerRef.current?.scrollToTop()} />

      <OrderDrawer
        isOpen={drawerOpen}
        lines={bagLines}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onClearBag={handleClearBag}
      />
    </div>
  );
}

export default App;
