import SocialLinks from "@/components/SocialLinks";
import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl animate-float" />
        <div className="absolute -right-16 bottom-16 h-80 w-80 rounded-full bg-violet-600/25 blur-3xl animate-float-delayed" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.12),transparent_55%)]" />
        <div className="hero-grid absolute inset-0 opacity-40" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl animate-fade-up">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-sky-300/90">
            Full Stack Developer
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-xl">
            {profile.tagline}
          </p>

          <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#projects"
              className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-sky-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:brightness-110 sm:w-auto"
            >
              View Projects
            </a>
            <a
              href={profile.resumePath}
              download="Gagan_Kumar_Resume.pdf"
              className="inline-flex w-full items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:border-violet-400/40 hover:bg-violet-500/10 sm:w-auto"
            >
              Download Resume
            </a>
          </div>

          <SocialLinks className="mt-10" />
        </div>
      </div>
    </section>
  );
}
