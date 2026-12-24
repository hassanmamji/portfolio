"use client";
import { useEffect, useState } from "react";

// Short lines that pop up above the WhatsApp icon, one after another, then disappear.
const messages = [
  "Got a project in mind? Let's talk!",
  "Hi! Need a website or web app? 👋",
  "Let's build something great together.",
  "Have a question? Message me here.",
];

export default function WhatsAppButton() {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const [text, setText] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!number) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let cancelled = false;
    const wait = (ms: number) => new Promise<void>((resolve) => timers.push(setTimeout(resolve, ms)));

    (async () => {
      await wait(2500);
      let i = 0;
      while (!cancelled) {
        const message = messages[i % messages.length];
        setVisible(true);
        if (reduceMotion) {
          setText(message);
        } else {
          for (let c = 1; c <= message.length && !cancelled; c++) {
            setText(message.slice(0, c));
            await wait(35);
          }
        }
        await wait(3500); // stays on screen
        setVisible(false);
        await wait(2500); // pause before the next line
        i++;
      }
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [number]);

  if (!number) return null;
  const href = `https://wa.me/${number}`;

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        tabIndex={-1}
        aria-hidden
        className={`max-w-[14rem] rounded-2xl rounded-br-sm bg-[#0a0a0a] px-4 py-2.5 text-sm leading-snug text-white shadow-lg transition-all duration-300 ${
          visible ? "pointer-events-auto translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        {text}
      </a>

      <div className="pointer-events-auto relative">
        {/* Two soft rings that spread out and fade, one after the other */}
        <span className="wa-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/50" aria-hidden />
        <span className="wa-ring wa-ring-delay pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/50" aria-hidden />
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.2 1.2-1.7 1.2-.4.1-1 .1-1.6-.1-3-1.2-4.9-4.2-5.1-4.4-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5c-.2.2-.3.3-.1.6.9 1.5 2 2.2 3.4 2.9.3.1.4.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.9.9c.3.1.4.2.5.3 0 .1 0 .6-.2 1.2Z" />
          </svg>
        </a>
      </div>
    </div>
  );
}