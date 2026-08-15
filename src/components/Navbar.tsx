const links = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#ai", label: "AI" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 z-50 flex w-full justify-between px-8 py-5">
      <a href="#top" className="font-display text-lg font-bold tracking-tight">JINGJING MO</a>
      <div className="hidden gap-6 md:flex">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="text-sm font-medium text-muted hover:text-accent">{l.label}</a>
        ))}
      </div>
    </nav>
  );
}
