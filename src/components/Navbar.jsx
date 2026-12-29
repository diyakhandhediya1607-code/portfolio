
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#f7f6f2]/95 backdrop-blur-md border-b border-[#14243a]/10">
      <nav className="site-container h-20 flex items-center justify-between">

        <a href="#home" className="text-2xl font-bold tracking-tight text-[#14243a]">
          {/* D<span className="text-[#7893b5]">.</span> */}
        </a>

        <div className="hidden md:flex items-center gap-9">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-[#505967] hover:text-[#14243a] transition-colors"
            >
              {link.name}
            </a>
          ))}

          <a href="#contact" className="navy-button text-sm">
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-[#14243a]"
          aria-label="Toggle navigation"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-[#f7f6f2] border-t border-[#14243a]/10 px-6 py-6 flex flex-col gap-5">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-[#14243a]"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="navy-button"
          >
            Let's Talk
          </a>
        </div>
      )}
    </header>
  );
}

export default Navbar;
