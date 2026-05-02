import PageShell from '../components/PageShell';
import Reveal from '../components/Reveal';

const papers = [
  { title: 'Fiscal Transparency and Local Government Trust', type: 'Policy Paper · 2025' },
  { title: 'Youth Employment Reform: A Multi-Ministry Framework', type: 'Legislative Brief · 2024' },
  { title: 'Parliamentary Oversight Toolkit for Climate Finance', type: 'Committee Dossier · 2023' }
];

export default function WorkPage() {
  return (
    <PageShell>
      <Reveal>
        <section className="glass rounded-3xl p-10 md:p-14">
          <h1 className="mb-5 text-4xl font-semibold">Work</h1>
          <p className="max-w-2xl text-white/70">Selected policy papers, parliamentary submissions, and strategic advisory work.</p>
        </section>
      </Reveal>
      <section className="grid gap-5">
        {papers.map((paper) => (
          <Reveal key={paper.title}>
            <article className="glass rounded-2xl p-6 transition hover:border-accent">
              <p className="text-sm text-accent">{paper.type}</p>
              <h2 className="text-xl">{paper.title}</h2>
            </article>
          </Reveal>
        ))}
      </section>
    </PageShell>
  );
}
