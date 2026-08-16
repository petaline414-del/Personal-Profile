import { Fragment } from "react";
import Image from "next/image";

const words = [
  { text: "Hi," },
  { text: "I'm" },
  { text: "Jingjing.", br: true },
  { text: "Using" },
  { text: "AI", highlight: true },
  { text: "to" },
  { text: "push" },
  { text: "the" },
  { text: "boundaries" },
  { text: "of" },
  { text: "what" },
  { text: "a" },
  { text: "liberal-arts", highlight: true },
  { text: "mind" },
  { text: "can" },
  { text: "explore." },
];

export default function Hero() {
  return (
    <section id="top" className="flex min-h-screen items-center px-8 py-24 md:px-16">
      <div className="flex w-full flex-col items-center gap-10 lg:flex-row lg:items-end lg:gap-[5%]">
        <h1
          aria-label="Hi, I'm Jingjing. Using AI to push the boundaries of what a liberal-arts mind can explore."
          className="w-full font-body text-[32px] font-bold leading-[1.25] text-ink sm:text-[40px] lg:w-[57%] lg:text-[60px]"
        >
          {words.map((w, i) => (
            <Fragment key={i}>
              <span
                className={`hero-word ${w.highlight ? "highlight" : ""}`}
                style={{
                  animationDelay: `${0.2 + i * 0.12}s`,
                  marginRight: !w.br && i < words.length - 1 ? "0.4em" : undefined,
                }}
              >
                {w.text}
              </span>
              {w.br ? <br /> : null}
            </Fragment>
          ))}
        </h1>
        <div className="w-[80%] md:w-[60%] lg:w-[38%]">
          <Image
            src="/images/portrait.jpg"
            alt="Jingjing"
            width={1280}
            height={1920}
            priority
            className="aspect-[3/4] w-full object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
