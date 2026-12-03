import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "About Us", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Photos", href: "#photos" },
    { label: "News", href: "/" },
    { label: "Contact Us", href: "#contact" },
    { label: "Careers", href: "/" },
    { label: "More", href: "/" },
  ];

  return (
    <nav className="sticky top-0 left-0 z-50 w-full
    bg-gradient-to-b
     from-[#050B12]/100
     via-[#0D1E2D]/85
     via-100%
     to-[#142B40]/0
     text-white">
      <div className="flex h-20 w-full items-center justify-between px-8">
        <a href="#home" className="text-3xl font-bold tracking-wider">
          SGL
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition hover:text-sky-400"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile hamburger button */}
        <button
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span className={`h-0.5 w-7 bg-white transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-7 bg-white transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-7 bg-white transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="absolute left-0 top-20 flex w-full flex-col border-t border-white/10 bg-[#0D1E2D] px-8 py-4 shadow-xl md:hidden">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-white/10 py-4 transition hover:text-sky-400 last:border-0"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
