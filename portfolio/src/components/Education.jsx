import SectionHeading from "@/components/SectionHeading";
import { certificates, education } from "@/data/portfolio";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Journey"
          title="Education & Certificates"
          description="Academic foundation and certifications that support my development work."
        />

        <div className="mx-auto grid max-w-4xl gap-6">
          {education.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-violet-500/[0.06] p-6 sm:p-8 animate-fade-up"
            >
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-sky-300">
                Education
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-violet-200">{item.institution}</p>
              <p className="mt-4 leading-relaxed text-slate-400">
                {item.description}
              </p>
            </article>
          ))}

          {certificates.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {certificates.map((certificate) => (
                <article
                  key={certificate.title}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <p className="text-sm font-medium uppercase tracking-[0.18em] text-violet-300">
                    Certificate
                  </p>
                  <h3 className="mt-3 font-display text-xl font-semibold text-white">
                    {certificate.title}
                  </h3>
                  {certificate.issuer ? (
                    <p className="mt-2 text-slate-400">{certificate.issuer}</p>
                  ) : null}
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
