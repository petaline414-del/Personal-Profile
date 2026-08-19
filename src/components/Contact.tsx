"use client";

import { useState } from "react";
import Image from "next/image";

const EMAIL = "mjj8989414@163.com";

const travelCards = [
  { src: "/images/travel-cards/card-1.png", pos: "left-0 top-0 z-[1] rotate-[-3deg]", w: 260 },
  { src: "/images/travel-cards/card-2.png", pos: "left-[14%] top-[32%] z-[2] rotate-[2deg]", w: 240 },
  { src: "/images/travel-cards/card-3.png", pos: "left-[6%] top-[60%] z-[3] rotate-[-1deg]", w: 250 },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="px-8 py-20 md:px-16">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-[45%_55%] md:items-center">
        {/* 左栏：旅行贴纸卡墙 */}
        <div className="relative mx-auto h-[440px] w-full max-w-[420px]">
          {travelCards.map((card) => (
            <div key={card.src} className={`absolute ${card.pos}`} style={{ width: card.w }}>
              <div className="bg-white p-2 pb-6 shadow-[0_2px_8px_rgba(0,0,0,0.08),0_12px_32px_rgba(0,0,0,0.06)]">
                <Image
                  src={card.src}
                  alt="Travel memory sticker card"
                  width={1216}
                  height={832}
                  sizes="(max-width: 768px) 60vw, 260px"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>

        {/* 右栏：联系方式 */}
        <div>
          <p className="text-xs font-medium tracking-[0.25em] text-muted">
            EXPLORATION &amp; CONTACT
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold md:text-5xl">
            Let&apos;s <span className="font-hand text-accent">Talk</span>
          </h2>
          <p className="mt-4 max-w-md text-lg text-muted">
            Open to overseas brand marketing roles and collaborations — reach out anytime.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="cursor-pointer rounded-full bg-accent px-6 py-3 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-[#b8ee00]"
            >
              Email Me
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="cursor-pointer rounded-full border-2 border-ink px-6 py-3 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:border-accent"
            >
              {copied ? "Copied!" : "Copy Email"}
            </button>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer rounded-full border-2 border-ink px-6 py-3 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:border-accent"
            >
              View Resume
            </a>
          </div>

          <p className="mt-10 font-hand text-2xl text-ink md:text-3xl">
            The next chapter — let&apos;s create it together.
          </p>
        </div>
      </div>

      <p className="mt-20 text-sm text-muted">
        © 2026 Jingjing Mo · Built with AI collaboration
      </p>
    </footer>
  );
}
