import Link from "next/link"
import { Instagram, Facebook, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative overflow-hidden py-16 bg-[oklch(0.09_0.015_258)] text-[oklch(0.93_0.01_220)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,oklch(0.62_0.17_240_/_0.12),transparent_38%),radial-gradient(circle_at_85%_90%,oklch(0.7_0.15_210_/_0.1),transparent_45%)]"
      />
      <div className="container relative z-10 mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12 reveal-stagger">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="font-serif text-3xl font-bold mb-4 inline-block">
              Savoria
            </Link>
            <p className="text-[oklch(0.82_0.01_220)]/75 leading-relaxed max-w-md">
              Experience culinary excellence in an atmosphere of elegance and warmth.
              Every dish tells a story, every visit creates a memory.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-medium mb-4 uppercase tracking-widest text-sm">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {["Menu", "Reservations", "About Us", "Gallery", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <Link
                      href={`#${link.toLowerCase().replace(" ", "-")}`}
                      className="text-[oklch(0.82_0.01_220)]/75 hover:text-cyan-200 transition-colors text-sm"
                    >
                      {link}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-medium mb-4 uppercase tracking-widest text-sm">
              Follow Us
            </h3>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-cyan-300/35 bg-[oklch(0.14_0.015_255)] flex items-center justify-center text-cyan-100 hover:bg-cyan-300/15 hover:text-cyan-200 transition-colors hover-lift"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-cyan-300/35 bg-[oklch(0.14_0.015_255)] flex items-center justify-center text-cyan-100 hover:bg-cyan-300/15 hover:text-cyan-200 transition-colors hover-lift"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-cyan-300/35 bg-[oklch(0.14_0.015_255)] flex items-center justify-center text-cyan-100 hover:bg-cyan-300/15 hover:text-cyan-200 transition-colors hover-lift"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-cyan-300/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[oklch(0.78_0.01_220)]/60 text-sm">
            &copy; {new Date().getFullYear()} Savoria. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link
              href="#"
              className="text-[oklch(0.78_0.01_220)]/60 hover:text-cyan-200 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-[oklch(0.78_0.01_220)]/60 hover:text-cyan-200 transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
