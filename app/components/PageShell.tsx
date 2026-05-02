import Navbar from './Navbar';

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 pb-16">
      <Navbar />
      <div className="space-y-8">{children}</div>
    </main>
  );
}
