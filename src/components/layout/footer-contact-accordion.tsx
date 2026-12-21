"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FooterContactAccordion({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="footer-contact-panel"
        className="w-full py-4 flex items-center justify-between text-left lg:hidden cursor-pointer min-h-11"
      >
        <span className="flex items-center gap-3 font-heading font-bold text-[13px] uppercase tracking-[0.14em] text-white">
          <span
            aria-hidden="true"
            className="h-[2px] w-7 shrink-0 bg-growth-lime"
          />
          <span>Get in Touch</span>
        </span>
        <ChevronDown
          className={`w-4 h-4 text-light-steel/80 transition-transform duration-200 ${
            open ? "rotate-180 text-growth-lime" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <h3 className="hidden lg:flex items-center gap-3 font-heading font-bold text-[13px] uppercase tracking-[0.14em] text-white mb-5">
        <span
          aria-hidden="true"
          className="h-[2px] w-7 shrink-0 bg-growth-lime"
        />
        <span>Get in Touch</span>
      </h3>

      <div
        id="footer-contact-panel"
        className={`${open ? "block pb-5" : "hidden"} lg:block space-y-4`}
      >
        {children}
      </div>
    </div>
  );
}
