import PageShell from '../components/PageShell';
import Reveal from '../components/Reveal';

export default function ContactPage() {
  return (
    <PageShell>
      <Reveal>
        <section className="glass rounded-3xl p-10 md:p-14">
          <h1 className="mb-6 text-4xl font-semibold">Contact</h1>
          <div className="grid gap-8 md:grid-cols-2">
            <form className="space-y-4">
              <input className="glass w-full rounded-xl px-4 py-3 text-sm outline-none focus:border-accent" placeholder="Name" />
              <input className="glass w-full rounded-xl px-4 py-3 text-sm outline-none focus:border-accent" placeholder="Email" type="email" />
              <textarea className="glass h-36 w-full rounded-xl px-4 py-3 text-sm outline-none focus:border-accent" placeholder="Message" />
              <button className="rounded-xl bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:opacity-90" type="submit">Send Message</button>
            </form>
            <div className="space-y-3 text-white/75">
              <p>Email: hello@policyresearcher.org</p>
              <p>X/Twitter: @policywithdata</p>
              <p>LinkedIn: linkedin.com/in/policyresearch</p>
            </div>
          </div>
        </section>
      </Reveal>
    </PageShell>
  );
}
