import Image from "next/image";

const highlights = ["Integrated Marketing", "KOL Marketing", "Marketing Trainee"];

const photos = [
  {
    src: "/images/education/education-1.jpg",
    alt: "Life 1",
    className:
      "z-10 aspect-[3/4] w-[150px] -rotate-1 md:absolute md:left-[34%] md:top-[6%] md:w-[34%] md:rotate-3",
  },
  {
    src: "/images/education/education-2.jpg",
    alt: "Life 2",
    className:
      "z-0 aspect-[2/3] w-[140px] rotate-1 md:absolute md:left-0 md:top-[2%] md:w-[42%] md:-rotate-3",
  },
  {
    src: "/images/education/education-3.jpg",
    alt: "Life 3",
    className:
      "z-30 aspect-[2/3] w-[120px] rotate-2 md:absolute md:left-[6%] md:top-[42%] md:w-[26%] md:-rotate-6",
  },
  {
    src: "/images/education/education-4.jpg",
    alt: "Life 4",
    className:
      "z-20 aspect-[3/4] w-[130px] -rotate-2 md:absolute md:left-[64%] md:top-[1%] md:w-[28%] md:rotate-6",
  },
  {
    src: "/images/education/education-5.jpg",
    alt: "Life 5",
    className:
      "z-20 aspect-[2/3] w-[115px] rotate-1 md:absolute md:left-[58%] md:top-[47%] md:w-[30%] md:rotate-2",
  },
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

        <div className="flex flex-wrap items-center justify-center gap-4 md:block md:relative md:aspect-[5/6]">
          {photos.map((photo) => (
            <div
              key={photo.src}
              className={`relative overflow-hidden rounded-lg border-4 border-white bg-paper shadow-lg ${photo.className}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 45vw, 30vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
