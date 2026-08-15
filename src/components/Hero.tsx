import Image from "next/image";

export default function Hero() {
  return (
    <section id="top" className="flex min-h-screen items-center px-8 md:px-16">
      <div className="grid w-full grid-cols-1 gap-10 md:grid-cols-2 md:items-center">
        <h1 className="font-display text-5xl font-bold leading-tight md:text-7xl">
          Overseas brand marketer —{" "}
          <span className="font-hand text-accent">turning</span> consumer insights
          into <span className="text-accent">global</span> campaigns.
        </h1>
        <div className="relative">
          <Image
            src="/images/portrait.jpg"
            alt="Jingjing Mo"
            width={1280}
            height={1920}
            priority
            className="mx-auto w-64 grayscale md:w-80"
          />
        </div>
      </div>
    </section>
  );
}
