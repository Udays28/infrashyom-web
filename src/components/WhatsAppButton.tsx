import { site } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/Icons";

const message = "Hi Infrashyom, I'd like to discuss a project.";

/** Floating WhatsApp chat button, bottom-right on every page. */
export function WhatsAppButton() {
  return (
    <a
      href={`${site.whatsappHref}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Infrashyom on WhatsApp (${site.phone})`}
      className="wa-float group fixed bottom-5 right-5 z-[60] flex h-14 items-center rounded-full bg-[#25D366] pl-4 pr-4 text-white shadow-[0_12px_32px_-8px_rgba(37,211,102,0.55)] transition-[padding,transform] duration-500 ease-out-expo hover:-translate-y-0.5 hover:pr-5 sm:bottom-7 sm:right-7"
    >
      <WhatsAppIcon className="size-6 shrink-0" aria-hidden />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-[15px] font-medium transition-[max-width,margin] duration-500 ease-out-expo group-hover:ml-2.5 group-hover:max-w-40 group-focus-visible:ml-2.5 group-focus-visible:max-w-40">
        Chat on WhatsApp
      </span>
    </a>
  );
}
