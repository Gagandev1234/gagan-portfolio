import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About"
          title="About Me"
          description="A developer focused on building practical, polished full stack applications."
        />

        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-[1fr_1.2fr] md:items-start">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-sky-500/20 via-slate-900 to-violet-600/20 p-6 sm:p-8 animate-fade-up">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.25),transparent_50%)]" />
            <div className="relative">
              <p className="font-display text-2xl font-semibold text-white">
                {profile.name}
              </p>
              <p className="mt-2 text-sky-300">{profile.role}</p>
              <p className="mt-6 text-sm leading-relaxed text-slate-300">
                BCA Graduate · {profile.location}
              </p>
            </div>
          </div>

          <div className="space-y-5 animate-fade-up-delayed">
            {profile.about.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-slate-300 sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
