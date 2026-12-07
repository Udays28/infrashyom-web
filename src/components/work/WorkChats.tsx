"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { ArrowUpRight, CheckCheck, Globe, Mic, Paperclip, Smile } from "lucide-react";
import { cn } from "@/lib/cn";

type Msg = { from: "client" | "us"; text: string } | { from: "card" };

type Chat = {
  slug: string;
  name: string;
  where: string;
  domain: string;
  built: string;
  platform: string;
  time: string;
  avatar: "lime" | "ink" | "white";
  msgs: Msg[];
};

/**
 * The conversations are illustrative (paraphrasing each client's brief); the projects and sites are real.
 * Never put results or numbers in a client's mouth here.
 */
const chats: Chat[] = [
  {
    slug: "lake-city-hospital",
    name: "Lake City Hospital",
    where: "Bhopal",
    domain: "lakecityhospital.in",
    built: "Hospital website",
    platform: "WordPress",
    time: "10:42",
    avatar: "lime",
    msgs: [
      { from: "client", text: "Patients call the front desk just to ask which doctor sits when." },
      { from: "client", text: "Can they find our departments and doctors online?" },
      { from: "us", text: "Done — every department and specialist gets their own page." },
      { from: "us", text: "And patients can request an appointment right from the site." },
      { from: "card" },
    ],
  },
  {
    slug: "mummas-cart",
    name: "Mumma's Cart",
    where: "D2C food",
    domain: "mummascart.in",
    built: "Online store",
    platform: "Shopify",
    time: "11:15",
    avatar: "ink",
    msgs: [
      { from: "client", text: "Ghar jaisa khana bechte hain — pickles, laddus, atta." },
      { from: "client", text: "Par saare orders WhatsApp pe aate hain 😅" },
      { from: "us", text: "Chalo, proper store banate hain." },
      { from: "us", text: "Browse, add to cart, pay — orders land in one place." },
      { from: "card" },
    ],
  },
  {
    slug: "genes-india",
    name: "GENES India",
    where: "Indore",
    domain: "genesindia.org",
    built: "B2B website",
    platform: "React",
    time: "12:03",
    avatar: "white",
    msgs: [
      { from: "client", text: "Hospitals need to trust us before they partner. Compliance matters." },
      { from: "us", text: "Then the site should walk them through it, step by step." },
      { from: "us", text: "Built around a clear, compliant hospital-partnership journey." },
      { from: "card" },
    ],
  },
  {
    slug: "lets-box-it",
    name: "Let's Box It",
    where: "Packaging",
    domain: "letsboxit.in",
    built: "Packaging store",
    platform: "Shopify",
    time: "14:20",
    avatar: "lime",
    msgs: [
      { from: "client", text: "Bakeries want boxes with their own logo printed." },
      { from: "client", text: "How do we sell that online?" },
      { from: "us", text: "Ready boxes sell straight from the store…" },
      { from: "us", text: "…and custom-logo orders jump to a WhatsApp chat with you." },
      { from: "card" },
    ],
  },
  {
    slug: "lifespring",
    name: "LifeSpring",
    where: "Bhopal",
    domain: "lifespringbhopal.com",
    built: "Clinic website",
    platform: "React",
    time: "16:48",
    avatar: "ink",
    msgs: [
      { from: "client", text: "We need a website that feels as premium as the care we give." },
      { from: "us", text: "Calm, fast and modern — for women's health, IVF and 3D laparoscopy." },
      { from: "card" },
    ],
  },
  {
    slug: "the-tohfa-belle",
    name: "The Tohfa Belle",
    where: "Corporate gifting",
    domain: "thetohfabelle.com",
    built: "B2B gifting store",
    platform: "Shopify",
    time: "18:05",
    avatar: "white",
    msgs: [
      { from: "client", text: "Companies order gifts in bulk, and our catalogue lives in PDFs." },
      { from: "us", text: "Let's put it in a store they can actually shop." },
      { from: "us", text: "Branded diaries, drinkware and curated hampers — all browsable." },
      { from: "card" },
    ],
  },
];

const initials = (n: string) => {
  const words = n.replace(/[^A-Za-z ]/g, "").split(" ").filter(Boolean);
  if (words.length === 1) return (words[0].match(/[A-Z]/g) ?? [words[0][0]]).slice(0, 2).join("").toUpperCase();
  return words.slice(0, 2).map((w) => w[0]).join("").toUpperCase();
};

const avatarTone = {
  lime: "bg-lime text-ink border-ink",
  ink: "bg-ink text-lime border-ink",
  white: "bg-white text-ink border-ink",
};

export function WorkChats() {
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);
  const [started, setStarted] = useState(false);
  const [picked, setPicked] = useState(false);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]));

  const chat = chats[active];
  const visible = reduce ? chat.msgs.length : shown;

  // Start when the phone scrolls into view.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setStarted(true);
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Play the conversation message by message, then move on to the next chat.
  useEffect(() => {
    if (!started || reduce) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let t = 350;
    chat.msgs.forEach((m, i) => {
      if (m.from !== "client") {
        timers.push(setTimeout(() => setTyping(true), t));
        t += m.from === "card" ? 700 : 1000;
      }
      timers.push(
        setTimeout(() => {
          setTyping(false);
          setShown(i + 1);
        }, t),
      );
      t += m.from === "client" ? 750 : 600;
    });
    if (!picked) {
      timers.push(
        setTimeout(() => {
          const next = (active + 1) % chats.length;
          setShown(0);
          setActive(next);
          setSeen((s) => new Set(s).add(next));
        }, t + 3800),
      );
    }
    return () => timers.forEach(clearTimeout);
  }, [active, started, picked, reduce, chat.msgs]);

  const open = (i: number) => {
    setPicked(true);
    setTyping(false);
    setShown(0);
    setActive(i);
    setSeen((s) => new Set(s).add(i));
  };

  const preview = (c: Chat) => {
    const last = c.msgs.filter((m): m is { from: "client" | "us"; text: string } => m.from !== "card").at(-1);
    return last?.text ?? "";
  };

  return (
    <div ref={root} className="relative mt-14 grid grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
      {/* ── chat list (desktop) / status avatars (mobile) ── */}
      <div className="relative">
        <div className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:hidden">
          {chats.map((c, i) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => open(i)}
              aria-pressed={i === active}
              className="flex w-16 shrink-0 flex-col items-center gap-1.5"
            >
              <span className={cn("rounded-full p-[3px] transition-colors", i === active ? "bg-ink" : seen.has(i) ? "bg-ink/15" : "bg-lime")}>
                <span className={cn("grid size-14 place-items-center rounded-full border-2 border-white font-display text-[15px] font-extrabold", avatarTone[c.avatar])}>
                  {initials(c.name)}
                </span>
              </span>
              <span className="w-full truncate text-center text-[11px] font-medium">{c.name}</span>
            </button>
          ))}
        </div>

        <div className="hidden overflow-hidden rounded-[1.75rem] border-[1.5px] border-ink bg-white shadow-[6px_6px_0_0_#0a0a0a] lg:block">
          <div className="flex items-center justify-between border-b-[1.5px] border-ink bg-lime px-5 py-3.5">
            <span className="font-display text-[18px] font-extrabold tracking-tight">Chats</span>
            <span className="rounded-full bg-ink px-2.5 py-0.5 text-[11px] font-semibold text-lime">{chats.length} clients</span>
          </div>
          <ul>
            {chats.map((c, i) => (
              <li key={c.slug}>
                <button
                  type="button"
                  onClick={() => open(i)}
                  aria-pressed={i === active}
                  className={cn(
                    "flex w-full items-center gap-3.5 border-b border-ink/[0.07] px-5 py-3.5 text-left transition-colors last:border-0",
                    i === active ? "bg-paper" : "hover:bg-paper/60",
                  )}
                >
                  <span className={cn("grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] font-display text-[14px] font-extrabold", avatarTone[c.avatar])}>
                    {initials(c.name)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="truncate text-[15px] font-semibold">{c.name}</span>
                      <span className="shrink-0 text-[11px] text-ink/40">{c.time}</span>
                    </span>
                    <span className="mt-0.5 flex items-center justify-between gap-3">
                      <span className="truncate text-[13px] text-ink/55">
                        {i === active && typing ? <em className="not-italic text-ink">typing…</em> : preview(c)}
                      </span>
                      {!seen.has(i) && <span className="grid size-5 shrink-0 place-items-center rounded-full bg-lime text-[10px] font-bold">{c.msgs.length}</span>}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* hand-drawn hint */}
        <p aria-hidden className="pointer-events-none absolute -bottom-12 left-6 hidden -rotate-3 font-display text-[17px] font-bold text-ink/70 lg:block">
          tap a chat
          <svg viewBox="0 0 60 40" className="ml-1 inline w-12 -translate-y-3">
            <path d="M4 34 C 18 30, 34 20, 44 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M36 9 L45 5 L46 15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </p>
      </div>

      {/* ── the phone ── */}
      <div className="relative mx-auto w-full max-w-[430px]">
        <span className="absolute -left-3 -top-5 z-10 -rotate-6 rounded-full border-[1.5px] border-ink bg-white px-3.5 py-1.5 text-[13px] font-semibold shadow-[3px_3px_0_0_#0a0a0a] sm:-left-10">
          Every project starts with a message
        </span>
        <span className="absolute -bottom-5 -right-2 z-10 rotate-[5deg] rounded-full bg-ink px-3.5 py-1.5 text-[13px] font-semibold text-lime sm:-right-8">
          {chats.length} live projects ↓
        </span>

        <div className="overflow-hidden rounded-[2.6rem] border-[10px] border-ink bg-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.5)]">
          {/* header */}
          <div className="flex items-center gap-3 bg-white px-4 pb-3 pt-4">
            <span className={cn("grid size-10 shrink-0 place-items-center rounded-full border-[1.5px] font-display text-[13px] font-extrabold", avatarTone[chat.avatar])}>
              {initials(chat.name)}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[15px] font-semibold leading-tight">{chat.name}</span>
              <span className={cn("block text-[12px] leading-tight", typing ? "text-ink" : "text-ink/45")}>
                {typing ? "Infrashyom is typing…" : `${chat.where} · online`}
              </span>
            </span>
          </div>

          {/* messages */}
          <div
            aria-live="polite"
            className="relative flex h-[460px] flex-col justify-end gap-2 overflow-hidden bg-paper px-3.5 py-4 sm:h-[500px]"
          >
            <div aria-hidden className="dots absolute inset-0 text-ink/[0.06]" />
            <p className="relative mx-auto mb-auto shrink-0 rounded-full bg-white/80 px-3 py-1 text-[11px] text-ink/50">Today</p>
            {chat.msgs.slice(0, visible).map((m, i) =>
              m.from === "card" ? (
                <Link
                  key={`${chat.slug}-${i}`}
                  href={`/work/${chat.slug}`}
                  className="chat-pop group relative ml-auto block w-[82%] shrink-0 overflow-hidden rounded-2xl rounded-br-md border-[1.5px] border-ink bg-white"
                >
                  <span className="flex items-center gap-3 bg-lime px-3.5 py-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-ink text-lime">
                      <Globe className="size-5" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-display text-[16px] font-extrabold leading-tight">{chat.domain}</span>
                      <span className="block text-[12px] text-ink/70">
                        {chat.built} · {chat.platform}
                      </span>
                    </span>
                  </span>
                  <span className="flex items-center justify-between px-3.5 py-2.5 text-[13px] font-semibold">
                    <span className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full bg-[#25D366]" /> Live &amp; delivered
                    </span>
                    <span className="flex items-center gap-1 text-ink/60 transition-colors group-hover:text-ink">
                      Full story <ArrowUpRight className="size-3.5" aria-hidden />
                    </span>
                  </span>
                </Link>
              ) : (
                <div
                  key={`${chat.slug}-${i}`}
                  className={cn(
                    "chat-pop relative max-w-[80%] shrink-0 px-3.5 py-2 text-[14.5px] leading-snug",
                    m.from === "client"
                      ? "mr-auto rounded-2xl rounded-bl-md bg-white text-ink shadow-[0_1px_0_rgba(0,0,0,0.06)]"
                      : "ml-auto rounded-2xl rounded-br-md bg-lime text-ink",
                  )}
                >
                  {m.text}
                  <span className="ml-2 inline-flex translate-y-0.5 items-center gap-0.5 text-[10px] text-ink/45">
                    {chat.time}
                    {m.from === "us" && <CheckCheck className="size-3.5 text-ink/70" aria-hidden />}
                  </span>
                </div>
              ),
            )}
            {typing && (
              <div className="chat-pop ml-auto flex shrink-0 gap-1 rounded-2xl rounded-br-md bg-lime px-4 py-3" aria-label="Infrashyom is typing">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="typing-dot size-2 rounded-full bg-ink/60" style={{ animationDelay: `${d * 0.15}s` }} />
                ))}
              </div>
            )}
          </div>

          {/* input bar */}
          <div className="flex items-center gap-2 bg-white px-3 py-3">
            <span className="flex flex-1 items-center gap-2 rounded-full bg-paper px-3.5 py-2.5 text-[13px] text-ink/40">
              <Smile className="size-4" aria-hidden /> Tell us about your business…
              <Paperclip className="ml-auto size-4" aria-hidden />
            </span>
            <Link href="/contact" aria-label="Start your own chat with us" className="grid size-10 place-items-center rounded-full bg-lime transition-transform hover:scale-110">
              <Mic className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
