"use client";

import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import SocialLinks from "@/components/SocialLinks";
import { profile } from "@/data/portfolio";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!profile.email) {
      return;
    }
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Connect"
          title="Get In Touch"
          description="Have a project idea or opportunity? Send a message and let's talk."
        />

        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-sky-500/10 via-slate-900 to-violet-600/10 p-6 sm:p-8 animate-fade-up">
            <h3 className="font-display text-2xl font-semibold text-white">
              Let&apos;s build something useful.
            </h3>
            <p className="mt-4 leading-relaxed text-slate-400">
              I am open to freelance work, collaborations, and full-time
              opportunities as a Full Stack Developer.
            </p>

            <div className="mt-8 space-y-4 text-sm text-slate-300">
              {profile.email ? (
                <p>
                  <span className="block text-slate-500">Email</span>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 inline-block break-all transition hover:text-sky-300"
                  >
                    {profile.email}
                  </a>
                </p>
              ) : null}
              <p>
                <span className="block text-slate-500">Location</span>
                <span className="mt-1 inline-block">{profile.location}</span>
              </p>
            </div>

            <SocialLinks className="mt-8" />
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 animate-fade-up-delayed"
          >
            <div className="grid gap-5">
              <label className="block">
                <span className="mb-2 block text-sm text-slate-400">Name</span>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-violet-400/50"
                  placeholder="Your name"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-slate-400">Email</span>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-violet-400/50"
                  placeholder="you@example.com"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-slate-400">Message</span>
                <textarea
                  required
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full resize-y rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-violet-400/50"
                  placeholder="Tell me about your project..."
                />
              </label>

              <button
                type="submit"
                disabled={!profile.email}
                className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-sky-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
