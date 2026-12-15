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
        <span className="font-heading font-bold text-[15.5px] text-white">
          Get in touch
        </span>
        <ChevronDown
          className={`w-4 h-4 text-light-steel/80 transition-transform duration-200 ${
            open ? "rotate-180 text-growth-lime" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <h3 className="hidden lg:block font-heading font-bold text-[17px] tracking-[-0.01em] text-white mb-4">
        Get in touch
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
