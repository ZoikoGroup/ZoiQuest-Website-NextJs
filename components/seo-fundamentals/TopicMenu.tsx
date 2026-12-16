"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDownIcon } from "./icons";

export type Topic = { id: string; label: string };

/** "Jump to a topic" button with a list of in-page anchors. */
export default function TopicMenu({ topics }: { topics: readonly Topic[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-14 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/35 bg-white/[0.07] px-[29px] text-[16px] font-bold leading-[21.86px] text-white transition-colors hover:bg-white/15"
      >
        Jump to a topic
        <ChevronDownIcon
          className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          id={menuId}
          className="absolute left-0 top-full z-20 mt-2 w-[260px] overflow-hidden rounded-[16px] border border-[#E3ECEC] bg-white py-2 shadow-[0_18px_40px_rgba(7,40,44,0.25)]"
        >
          {topics.map((t) => (
            <li key={t.id}>
              <a
                href={`#${t.id}`}
                onClick={() => setOpen(false)}
                className="block px-5 py-2.5 text-[15px] font-medium text-[#0C2E30] transition-colors hover:bg-[#F4F8F8] hover:text-[#0A6B66]"
              >
                {t.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
