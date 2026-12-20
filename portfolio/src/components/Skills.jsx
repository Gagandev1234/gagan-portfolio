import SectionHeading from "@/components/SectionHeading";
import { skills } from "@/data/portfolio";

const categories = ["Frontend", "Backend", "Database"];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="Technical Skills"
          description="Technologies I use to design, build, and ship full stack web applications."
        />

        <div className="grid gap-8 md:grid-cols-3">
          {categories.map((category, index) => (
            <div
              key={category}
              className="min-w-0 rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur sm:p-6 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className="font-display text-xl font-semibold text-white">
                {category}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-3">
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <li
                      key={skill.name}
                      className="rounded-xl border border-sky-400/20 bg-gradient-to-r from-sky-500/10 to-violet-500/10 px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:border-violet-400/40 hover:text-white"
                    >
                      {skill.name}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
