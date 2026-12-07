"use client";

import { useState, type FormEvent } from "react";
import { CheckCheck, SendHorizontal } from "lucide-react";
import { site } from "@/content/site";

const quickReplies = [
  { label: "A website", text: "Hi Infrashyom, I need a website for my business." },
  { label: "A Shopify store", text: "Hi Infrashyom, I want to start selling online with a Shopify store." },
  { label: "Custom software", text: "Hi Infrashyom, I want software to run my business operations." },
  { label: "Just exploring", text: "Hi Infrashyom, just exploring. Can we have a quick chat?" },
];

const wa = (text: string) => `${site.whatsappHref}?text=${encodeURIComponent(text)}`;

/** A WhatsApp-style card: pick a reply or type one, and it opens a real chat with that message ready. */
export function TeamChat() {
  const [msg, setMsg] = useState("");

  const send = (e: FormEvent) => {
    e.preventDefault();
    const text = msg.trim() || "Hi Infrashyom, I'd like to talk about a project.";
    window.open(wa(text), "_blank", "noopener,noreferrer");
  };

  return (
    <div data-hide-wa className="relative mx-auto w-full max-w-[440px] pt-6">
      <span className="absolute -top-1 right-6 z-10 rotate-6 rounded-full border-[1.5px] border-ink bg-white px-3.5 py-1.5 text-[13px] font-bold shadow-[3px_3px_0_0_#0a0a0a]">
        Say hi 👋
      </span>

      <div className="relative overflow-hidden rounded-[1.75rem] border-[1.5px] border-ink bg-white shadow-[7px_7px_0_0_#0a0a0a]">
        {/* header */}
        <div className="flex items-center gap-3 border-b-[1.5px] border-ink bg-ink px-5 py-3.5 text-white">
          <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-lime bg-lime font-display text-[20px] font-extrabold leading-none text-ink">
            i
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-bold">Team Infrashyom</span>
            <span className="flex items-center gap-1.5 text-[12px] text-white/60">
              <span className="size-1.5 rounded-full bg-lime" /> Bhopal · replies within a business day
            </span>
          </span>
        </div>

        {/* messages */}
        <div className="space-y-2.5 bg-paper px-5 py-5">
          <p className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm border border-ink/10 bg-white px-4 py-2.5 text-[15px] leading-snug">
            Hey there! 👋
          </p>
          <p className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm border border-ink/10 bg-white px-4 py-2.5 text-[15px] leading-snug">
            What are we building? Pick one, or type your own.
            <span className="ml-2 inline-flex translate-y-0.5 items-center text-[11px] text-ink/40">
              <CheckCheck className="size-3.5 text-lime-700" aria-hidden />
            </span>
          </p>
          <div className="flex flex-wrap justify-end gap-2 pt-1">
            {quickReplies.map((q) => (
              <a
                key={q.label}
                href={wa(q.text)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-[1.5px] border-ink bg-lime px-3.5 py-1.5 text-[14px] font-semibold transition-transform hover:-translate-y-0.5"
              >
                {q.label}
              </a>
            ))}
          </div>
        </div>

        {/* composer */}
        <form onSubmit={send} className="flex items-center gap-2 border-t-[1.5px] border-ink bg-white p-3">
          <label htmlFor="team-chat" className="sr-only">
            Your message to Infrashyom
          </label>
          <input
            id="team-chat"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder="Type your message…"
            className="min-w-0 flex-1 rounded-full bg-paper px-4 py-3 text-[15px] outline-none placeholder:text-ink/40 focus:ring-2 focus:ring-lime"
          />
          <button
            type="submit"
            aria-label="Send on WhatsApp"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-lime transition-transform hover:-translate-y-0.5"
          >
            <SendHorizontal className="size-5" aria-hidden />
          </button>
        </form>
      </div>
    </div>
  );
}
