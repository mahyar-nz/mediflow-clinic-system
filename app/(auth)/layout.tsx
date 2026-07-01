export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="grid min-h-screen overflow-hidden bg-background lg:grid-cols-[1.1fr_0.9fr]">
      <section className="relative hidden items-center justify-center bg-primary p-12 text-primary-foreground lg:flex">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.25),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(16,185,129,0.35),transparent_26%)]" />
        <div className="relative max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/80">Premium Clinic OS</p>
          <h1 className="mt-6 text-5xl font-semibold leading-tight">Patient care, appointments, revenue, and records in one calm workspace.</h1>
          <p className="mt-6 text-lg text-white/80">MediFlow gives healthcare teams the visibility and speed expected from a modern SaaS product.</p>
        </div>
      </section>
      <section className="flex items-center justify-center p-6">{children}</section>
    </main>
  );
}
