import Link from 'next/link';
import PageShell from './components/PageShell';
import Reveal from './components/Reveal';

export default function HomePage() {
  return (
    <PageShell>
      <section className="glass animate-float rounded-3xl p-10 md:p-16">
        <Reveal>
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-white/60">Policy Researcher</p>
          <h1 className="mb-5 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
            Evidence-driven policy for modern democratic institutions.
          </h1>
          <p className="max-w-2xl text-lg text-white/70">
            I translate complex governance challenges into practical, people-centered policy solutions.
          </p>
          <div className="mt-8 flex gap-3">
            <Link href="/work" className="rounded-xl bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:opacity-90">View Work</Link>
            <Link href="/contact" className="glass rounded-xl px-5 py-2.5 text-sm font-medium transition hover:border-accent">Get in Touch</Link>
          </div>
        </Reveal>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          ['Legislative Briefs', 'Focused recommendations for members of parliament and committees.'],
          ['Policy Evaluation', 'Impact assessments grounded in data and field interviews.'],
          ['Public Affairs', 'Communication strategy for civic trust and policy adoption.']
        ].map(([title, desc]) => (
          <Reveal key={title}>
            <article className="glass rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-accent">
              <h3 className="mb-2 text-lg font-medium">{title}</h3>
              <p className="text-sm text-white/70">{desc}</p>
            </article>
          </Reveal>
        ))}
      </section>
    </PageShell>
  );
}
