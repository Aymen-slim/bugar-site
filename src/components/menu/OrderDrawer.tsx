import { useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X, CheckCircle2 } from 'lucide-react';
import type { MenuItem } from '../../data/menu';

export interface BagLine {
  item: MenuItem;
  quantity: number;
}

interface OrderDrawerProps {
  isOpen: boolean;
  lines: BagLine[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onClearBag: () => void;
}

export function OrderDrawer({
  isOpen,
  lines,
  onClose,
  onUpdateQty,
  onClearBag,
}: OrderDrawerProps) {
  const [placedTicket, setPlacedTicket] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = lines.reduce((sum, l) => sum + l.item.price * l.quantity, 0);
  const tax = subtotal * 0.0825;
  const total = subtotal + tax;

  const handlePlaceOrder = () => {
    const ticketNum = `AS-${Math.floor(300 + Math.random() * 699)}`;
    setPlacedTicket(ticketNum);
    onClearBag();
  };

  const handleClose = () => {
    setPlacedTicket(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Order bag"
    >
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
        onClick={handleClose}
      />

      <div
        data-lenis-prevent
        className="relative z-10 w-full max-w-md h-full bg-[#F5F4F0] border-l border-[#DED9CF] flex flex-col shadow-2xl"
      >
        <div className="px-6 py-5 border-b border-[#DED9CF] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#C8281D]" />
            <h2 className="font-display text-2xl tracking-wide text-[#111111]">YOUR ORDER BAG</h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-9 h-9 rounded-full border border-[#DED9CF] flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {placedTicket ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <CheckCircle2 className="w-12 h-12 text-[#166534] mb-4" />
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[#C8281D] font-semibold">
                ORDER CONFIRMED · TICKET #{placedTicket}
              </span>
              <h3 className="font-display text-4xl text-[#111111] mt-2">
                HITTING THE FLAT-TOP
              </h3>
              <p className="mt-3 text-sm text-[#524E48] leading-relaxed max-w-xs">
                Your patties are smashing now. Estimated courtside pickup time is{' '}
                <strong className="text-[#111111]">12 minutes</strong> in vented Overtime packaging.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-7 btn-primary px-6 py-3 rounded-full font-mono-tech text-xs uppercase tracking-wider cursor-pointer"
              >
                Back to The Lineup
              </button>
            </div>
          ) : lines.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <div className="w-14 h-14 rounded-full bg-[#EAE6DD] flex items-center justify-center mb-4 text-[#878177]">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="font-display text-2xl text-[#111111]">BAG IS EMPTY</p>
              <p className="mt-2 text-sm text-[#524E48] max-w-xs">
                Pick a Free Throw Shot, Layup, or Hook Shot from The Lineup to start your box.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {lines.map(({ item, quantity }) => (
                <li
                  key={item.id}
                  className="p-4 rounded-xl bg-white border border-[#DED9CF] flex items-start justify-between gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#878177]">
                      {item.code}
                    </div>
                    <div className="font-display text-xl text-[#111111] leading-tight mt-0.5">
                      {item.name}
                    </div>
                    <div className="font-mono-tech text-xs text-[#524E48] mt-1">
                      ${(item.price * quantity).toFixed(2)}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, -1)}
                      className="w-8 h-8 rounded-full border border-[#DED9CF] flex items-center justify-center text-[#111111] hover:border-[#111111] cursor-pointer"
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      {quantity === 1 ? <Trash2 className="w-3.5 h-3.5 text-[#C8281D]" /> : <Minus className="w-3.5 h-3.5" />}
                    </button>
                    <span className="font-mono-tech text-xs font-semibold w-5 text-center">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, 1)}
                      className="w-8 h-8 rounded-full border border-[#DED9CF] flex items-center justify-center text-[#111111] hover:border-[#111111] cursor-pointer"
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 && !placedTicket && (
          <div className="p-6 bg-white border-t border-[#DED9CF] space-y-4">
            <div className="space-y-1.5 font-mono-tech text-xs">
              <div className="flex justify-between text-[#524E48]">
                <span>SUBTOTAL</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#524E48]">
                <span>EST. TAX</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-[#111111] pt-2 border-t border-[#EFECE5]">
                <span>TOTAL</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              className="w-full btn-primary py-3.5 rounded-full font-mono-tech text-xs font-semibold uppercase tracking-widest cursor-pointer"
            >
              Place Pickup Order · ${total.toFixed(2)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
