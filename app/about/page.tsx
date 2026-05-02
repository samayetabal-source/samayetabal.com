import PageShell from '../components/PageShell';
import Reveal from '../components/Reveal';

const timeline = [
  { year: '2025–Present', role: 'Senior Policy Analyst, Civic Governance Lab' },
  { year: '2022–2025', role: 'Parliamentary Research Officer, National Assembly' },
  { year: '2019–2022', role: 'Public Policy Consultant, Independent Practice' }
];

export default function AboutPage() {
  return (
    <PageShell>
      <Reveal>
        <section className="glass rounded-3xl p-10 md:p-14">
          <h1 className="mb-6 text-4xl font-semibold">About</h1>
          <p className="max-w-3xl text-white/75">
            I am a policy researcher specializing in democratic institutions, social protection, and legislative reform.
            My work combines rigorous evidence review with stakeholder engagement to design implementable policy.
          </p>
        </section>
      </Reveal>

      <section className="space-y-4">
        {timeline.map((item) => (
          <Reveal key={item.year}>
            <article className="glass rounded-2xl p-6">
              <p className="text-sm text-accent">{item.year}</p>
              <h2 className="text-xl font-medium">{item.role}</h2>
            </article>
          </Reveal>
        ))}
      </section>
    </PageShell>
  );
}
