import Image from "next/image";

const highlights = ["Integrated Marketing", "KOL Marketing", "Marketing Trainee"];

const photos = [
  { src: "/images/education/education-1.jpg", alt: "Life 1", className: "col-span-3 aspect-[3/4] -rotate-2 md:-mt-4" },
  { src: "/images/education/education-2.jpg", alt: "Life 2", className: "col-span-2 aspect-[2/3] rotate-2 md:translate-y-6 md:-ml-3" },
  { src: "/images/education/education-3.jpg", alt: "Life 3", className: "col-span-3 aspect-[2/3] rotate-1 md:-translate-y-4 md:-mt-2" },
  { src: "/images/education/education-4.jpg", alt: "Life 4", className: "col-span-2 aspect-[3/4] -rotate-3 md:translate-y-8" },
  { src: "/images/education/education-5.jpg", alt: "Life 5", className: "col-span-3 aspect-[2/3] rotate-2 md:-mt-6 md:-translate-y-2" },
];

export default function About() {
  return (
    <section id="about" className="px-8 py-24 md:px-16">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            About <span className="font-hand text-accent">Me</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            A brand marketer focused on overseas markets — turning consumer insights
            into integrated campaigns and KOL strategies across consumer electronics
            and consumer brands.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {highlights.map((h) => (
              <span key={h} className="rounded-full bg-accent px-4 py-2 text-sm font-bold text-ink">
                {h}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-6 items-start gap-3 md:gap-4">
          {photos.map((photo) => (
            <div
              key={photo.src}
              className={`relative overflow-hidden rounded-lg bg-paper shadow-lg ${photo.className}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, 20vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
