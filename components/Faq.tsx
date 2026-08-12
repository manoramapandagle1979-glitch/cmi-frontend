"use client";

import { useState } from "react";

export type FaqItem = { q: string; a: string };

export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="flex flex-col gap-2.5">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div
            key={item.q}
            className={`rounded-tile border p-5 ${isOpen ? "border-primary bg-primary" : "border-line bg-surface-soft"}`}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : index)}
              className="flex w-full items-center justify-between gap-4 text-left"
              aria-expanded={isOpen}
            >
              <span className={`text-[15.5px] font-semibold ${isOpen ? "text-white" : "text-ink"}`}>{item.q}</span>
              <span className={`text-sm font-bold ${isOpen ? "text-white" : "text-ink"}`}>{isOpen ? "—" : "+"}</span>
            </button>
            {isOpen && <p className="mt-3 text-sm leading-relaxed text-on-primary">{item.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
