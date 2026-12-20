import SocialLinks from "@/components/SocialLinks";
import { navLinks, profile } from "@/data/portfolio";

export default function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-white/10 bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-display text-xl font-semibold text-white">
              {profile.name}
            </p>
            <p className="mt-2 text-sm text-slate-400">{profile.role}</p>
          </div>

          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <SocialLinks />
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <a
            href={profile.resumePath}
            download="Gagan_Kumar_Resume.pdf"
            className="transition hover:text-sky-300"
          >
            Download Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
