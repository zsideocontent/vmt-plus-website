import Link from "next/link";
import { Mail } from "lucide-react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#quote", label: "Get a Quote" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-30">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 flex items-center justify-between h-20">
        <Link href="#home" className="text-white font-extrabold text-2xl tracking-tight">
          VMT <span className="text-sky-400">PLUS</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold uppercase tracking-wide text-white/85 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="mailto:vmtpluswork@gmail.com"
          className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white"
        >
          <Mail size={16} />
          vmtpluswork@gmail.com
        </a>
      </div>
    </header>
  );
}
