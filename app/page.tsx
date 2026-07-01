import { ArrowRight, CalendarCheck, CheckCircle2, HeartPulse, ShieldCheck, Sparkles, Star, UsersRound } from "lucide-react";
import Link from "next/link";
import { AnimatedSection } from "@/components/animated-section";
import { AppLogo } from "@/components/app-logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  { title: "Smart Scheduling", description: "Calendar-driven appointment management with status tracking.", icon: CalendarCheck },
  { title: "Clinical Records", description: "Notes, diagnoses, prescriptions, labs, and attachments in one profile.", icon: HeartPulse },
  { title: "Secure Operations", description: "JWT auth, hashed passwords, protected routes, and role views.", icon: ShieldCheck },
  { title: "Revenue Intelligence", description: "Invoices, outstanding balances, and executive analytics.", icon: Sparkles }
];

export default function LandingPage() {
  return (
    <main className="bg-background">
      <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <AppLogo />
          <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
            <a href="#features">Features</a>
            <a href="#doctors">Doctors</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
          </nav>
          <Button asChild>
            <Link href="/login">Open Demo</Link>
          </Button>
        </div>
      </header>
      <section className="container grid min-h-[calc(100vh-4rem)] items-center gap-12 py-16 lg:grid-cols-[1fr_0.95fr]">
        <AnimatedSection>
          <div className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-sm text-muted-foreground">
            <Sparkles className="h-4 w-4 text-primary" />
            Portfolio-ready full stack healthcare SaaS
          </div>
          <h1 className="mt-6 text-4xl font-semibold leading-tight md:text-6xl">MediFlow</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            A premium clinic management platform for appointments, patients, doctors, medical records, billing, and analytics.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/login">
                Launch Dashboard <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#pricing">View Pricing</Link>
            </Button>
          </div>
        </AnimatedSection>
        <AnimatedSection className="glass-panel rounded-lg p-4">
          <div className="rounded-lg bg-card p-5 shadow-soft">
            <div className="grid gap-4 sm:grid-cols-3">
              {["Today's Appointments", "Revenue", "Patient Growth"].map((item, index) => (
                <div key={item} className="rounded-md border p-4">
                  <p className="text-xs text-muted-foreground">{item}</p>
                  <p className="mt-3 text-2xl font-semibold">{["18", "$51.2K", "+24%"][index]}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 h-64 rounded-md border bg-[linear-gradient(135deg,rgba(14,165,233,0.16),rgba(16,185,129,0.16)),repeating-linear-gradient(90deg,transparent,transparent_52px,rgba(148,163,184,0.18)_53px)] p-5">
              <div className="flex h-full items-end gap-3">
                {[42, 58, 49, 72, 78, 92, 84, 96].map((height, index) => (
                  <div key={index} className="flex-1 rounded-t-md bg-primary" style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>
      <section id="features" className="border-y bg-card py-20">
        <AnimatedSection className="container grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {features.map(({ title, description, icon: Icon }) => (
            <Card key={title}>
              <CardHeader>
                <Icon className="h-8 w-8 text-primary" />
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </AnimatedSection>
      </section>
      <section id="doctors" className="container py-20">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-semibold">Designed for every clinic role</h2>
            <p className="mt-3 text-muted-foreground">Administrators, doctors, and reception teams each get the workflow signals they need.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {["Administrator", "Doctor", "Receptionist"].map((role) => (
              <Card key={role}>
                <CardContent className="p-5">
                  <UsersRound className="h-7 w-7 text-primary" />
                  <h3 className="mt-4 font-semibold">{role}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">Role-specific dashboard widgets and protected access.</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-card py-20">
        <div className="container grid gap-5 md:grid-cols-3">
          {["A polished UI that immediately helped our sales demos.", "The workflow feels built for real clinic teams.", "Exactly the kind of SaaS portfolio quality clients notice."].map((quote) => (
            <Card key={quote}>
              <CardContent className="p-5">
                <div className="flex gap-1 text-amber-500">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-4 w-4 fill-current" />)}</div>
                <p className="mt-4 text-sm text-muted-foreground">{quote}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      <section id="pricing" className="container py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold">Simple clinic-ready pricing</h2>
          <p className="mt-3 text-muted-foreground">A production portfolio structure that can be adapted for real client billing plans.</p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {["Starter", "Growth", "Enterprise"].map((plan, index) => (
            <Card key={plan} className={index === 1 ? "border-primary" : ""}>
              <CardHeader>
                <CardTitle>{plan}</CardTitle>
                <CardDescription>{["Small practices", "Growing clinics", "Multi-location teams"][index]}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold">${[79, 149, 299][index]}<span className="text-sm text-muted-foreground">/mo</span></p>
                <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                  {["Patient management", "Appointments", "Billing", "Analytics"].map((item) => (
                    <li key={item} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" />{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      <section id="faq" className="border-t bg-card py-20">
        <div className="container grid gap-4 md:grid-cols-2">
          {["Does MediFlow include authentication?", "Can it connect to MongoDB?", "Is the dashboard role-based?", "Is it responsive?"].map((question) => (
            <Card key={question}>
              <CardHeader>
                <CardTitle className="text-base">{question}</CardTitle>
                <CardDescription>Yes. The project includes the requested full-stack foundation and professional UI states.</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>
      <footer className="container flex flex-col justify-between gap-4 py-8 text-sm text-muted-foreground md:flex-row">
        <AppLogo className="text-foreground" />
        <p>Built for modern clinics and professional SaaS portfolios.</p>
      </footer>
    </main>
  );
}
