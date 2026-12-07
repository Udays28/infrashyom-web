import {
  siFigma,
  siFlutter,
  siGooglesheets,
  siNextdotjs,
  siNodedotjs,
  siReact,
  siShopify,
  siTailwindcss,
  siTypescript,
  siVite,
  siWhatsapp,
  siWoocommerce,
  siWordpress,
  type SimpleIcon,
} from "simple-icons";
import { Reveal } from "@/components/ui/Reveal";

// Only tools listed in content/company.ts → techStack.
const logos: { icon: SimpleIcon; label: string }[] = [
  { icon: siReact, label: "React" },
  { icon: siNextdotjs, label: "Next.js" },
  { icon: siTypescript, label: "TypeScript" },
  { icon: siTailwindcss, label: "Tailwind CSS" },
  { icon: siVite, label: "Vite" },
  { icon: siNodedotjs, label: "Node.js" },
  { icon: siReact, label: "React Native" },
  { icon: siFlutter, label: "Flutter" },
  { icon: siShopify, label: "Shopify" },
  { icon: siWoocommerce, label: "WooCommerce" },
  { icon: siWordpress, label: "WordPress" },
  { icon: siFigma, label: "Figma" },
  { icon: siGooglesheets, label: "Google Sheets" },
  { icon: siWhatsapp, label: "WhatsApp" },
];

/** Logo grid on dark: monochrome by default, brand colour on hover. */
export function TechLogos() {
  return (
    <ul className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-4 lg:grid-cols-5">
      {logos.map(({ icon, label }, i) => (
        <Reveal as="li" key={label} delay={(i % 5) * 0.04} className="bg-ink">
          <div className="group flex aspect-square flex-col items-center justify-center gap-3 p-4 transition-colors hover:bg-white/[0.03]">
            <svg
              role="img"
              viewBox="0 0 24 24"
              className="size-8 fill-white/70 transition-[fill,transform] duration-500 ease-out-expo group-hover:scale-110 group-hover:fill-[var(--brand)] sm:size-9"
              style={{ "--brand": icon.hex === "000000" ? "#ffffff" : `#${icon.hex}` } as React.CSSProperties}
            >
              <title>{label}</title>
              <path d={icon.path} />
            </svg>
            <span className="text-center text-[12px] text-white/50 transition-colors group-hover:text-white/85">{label}</span>
          </div>
        </Reveal>
      ))}
      <li className="flex aspect-square flex-col items-center justify-center gap-2 bg-ink p-4 text-center">
        <span className="font-mono text-lg font-semibold text-lime">API</span>
        <span className="text-[12px] text-white/50">NimbusPost, payments &amp; more</span>
      </li>
    </ul>
  );
}
