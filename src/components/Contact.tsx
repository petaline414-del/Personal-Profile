export default function Contact() {
  return (
    <footer id="contact" className="px-8 py-20 md:px-16">
      <h2 className="font-display text-4xl font-bold md:text-5xl">
        Let&apos;s <span className="font-hand text-accent">talk</span>
      </h2>
      <div className="mt-8 space-y-3 text-lg md:text-2xl">
        <p>
          <a
            href="mailto:mjj8989414@163.com"
            className="cursor-pointer font-medium text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
          >
            mjj8989414@163.com
          </a>
        </p>
        <p>
          <a
            href="tel:+8618378073061"
            className="cursor-pointer font-medium text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
          >
            +86 18378073061
          </a>
        </p>
      </div>
      <p className="mt-16 text-sm text-muted">
        © 2026 Jingjing Mo · Built with AI collaboration
      </p>
    </footer>
  );
}
