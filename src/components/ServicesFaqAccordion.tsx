"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export interface FaqEntry {
  q: string;
  a: string;
}

export default function ServicesFaqAccordion({
  items,
  idPrefix = "srv-faq",
}: {
  items: FaqEntry[];
  idPrefix?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const btnId = `${idPrefix}-trigger-${idx}`;
        const panelId = `${idPrefix}-panel-${idx}`;
        return (
          <div
            key={item.q}
            className={`rounded-2xl border transition-all ${
              isOpen
                ? "bg-[#0a0a0b] border-[#0a0a0b] text-white shadow-xl"
                : "bg-white border-zinc-200 text-[#0a0a0b] hover:border-zinc-400"
            }`}
          >
            <button
              id={btnId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-right cursor-pointer min-h-[56px]"
            >
              <span className="font-bold text-base sm:text-lg leading-snug">{item.q}</span>
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                  isOpen ? "bg-[#e11d35] text-white" : "bg-[#f5f5f7] text-[#0a0a0b]"
                }`}
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 sm:px-6 pb-6 text-zinc-300 text-sm sm:text-base leading-[1.85] border-t border-white/10 pt-4">
                  {item.a}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
