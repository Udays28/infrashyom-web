"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

const message = "Hi Infrashyom, I'd like to discuss a project.";

/**
 * Floating WhatsApp chat button, bottom-right on every page.
 * Steps aside while an element marked `data-hide-wa` (the chat-with-Uday card) is on screen.
 */
export function WhatsAppButton() {
  const pathname = usePathname();
  // remembered per page, so a stale "hidden" never carries over after navigating
  const [state, setState] = useState({ path: "", hidden: false });
  const hidden = state.path === pathname && state.hidden;

  useEffect(() => {
    const targets = document.querySelectorAll("[data-hide-wa]");
    if (!targets.length) return;
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setState({ path: pathname, hidden: visible.size > 0 });
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <div
      className={cn(
        "fixed bottom-5 right-5 z-[60] transition-[opacity,transform] duration-300 sm:bottom-7 sm:right-7",
        hidden && "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <a
        href={`${site.whatsappHref}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with Infrashyom on WhatsApp (${site.phone})`}
        aria-hidden={hidden || undefined}
        tabIndex={hidden ? -1 : undefined}
        className="wa-float group flex h-14 items-center rounded-full bg-[#25D366] pl-4 pr-4 text-white shadow-[0_12px_32px_-8px_rgba(37,211,102,0.55)] transition-[padding,transform] duration-500 ease-out-expo hover:-translate-y-0.5 hover:pr-5"
      >
        <WhatsAppIcon className="size-6 shrink-0" aria-hidden />
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-[15px] font-medium transition-[max-width,margin] duration-500 ease-out-expo group-hover:ml-2.5 group-hover:max-w-40 group-focus-visible:ml-2.5 group-focus-visible:max-w-40">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
}
