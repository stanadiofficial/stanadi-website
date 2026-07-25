import Link from "next/link";
import { navLinks, siteConfig } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-stanadi-charcoal">
      <div className="section-padding !py-16">
        <div className="container-wide grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="text-lg font-medium uppercase tracking-wide">
              {siteConfig.name}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-stanadi-silver">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <p className="eyebrow mb-4">Navigate</p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-stanadi-mist transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">Contact</p>
            <ul className="space-y-3 text-sm text-stanadi-mist">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>{siteConfig.phone}</li>
              <li>{siteConfig.location}</li>
            </ul>
          </div>
        </div>

        <div className="container-wide mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-stanadi-silver md:flex-row md:items-center md:justify-between">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <p className="uppercase tracking-cinematic">Cinematic production</p>
        </div>
      </div>
    </footer>
  );
}
