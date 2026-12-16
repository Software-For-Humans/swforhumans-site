import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { AskAssistantButton } from "@/components/AskAssistantButton";
import { aiServices, bundles, promises, serviceGroups, type Service } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services: AI receptionists, websites & care",
  description:
    "AI receptionists that answer your customers 24/7 in Spanish and English, plus hosting, care, SEO and legal compliance for small businesses. Month-to-month, no lock-in.",
  alternates: { canonical: "/services" },
};

const GRADIENT = "linear-gradient(90deg, #AB55A1 0%, #358087 55%, #5AA1BA 100%)";

function Price({ children }: { children: React.ReactNode }) {
  return (
    <span className="shrink-0 font-mono text-[#5AA1BA]" style={{ fontSize: "var(--text-sm)" }}>
      {children}
    </span>
  );
}

function Row({ s }: { s: Service }) {
  return (
    <li className="flex flex-col gap-1 border-t border-white/10 py-5 md:flex-row md:items-baseline md:justify-between md:gap-8">
      <div className="max-w-xl">
        <h4 className="font-medium text-foreground" style={{ fontSize: "var(--text-base)" }}>
          {s.name}
        </h4>
        <p className="mt-1 font-light text-muted" style={{ fontSize: "var(--text-sm)", lineHeight: 1.5 }}>
          {s.body}
        </p>
      </div>
      <Price>{s.price}</Price>
    </li>
  );
}

export default function ServicesPage() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#383838]/80 backdrop-blur-md">
        <Container>
          <div className="flex h-16 items-center justify-between">
            <Logo />
            <Link
              href="/"
              className="font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-foreground"
            >
              ← Home
            </Link>
          </div>
        </Container>
      </header>

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="pt-20 pb-16 md:pt-32 md:pb-24">
          <Container>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">Services</p>
            <h1
              className="mt-4 font-medium tracking-tight text-foreground"
              style={{ fontSize: "var(--text-2xl)", lineHeight: 1.05 }}
            >
              Everything online.{" "}
              <em
                className="font-bold italic"
                style={{ background: GRADIENT, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}
              >
                Handled.
              </em>
            </h1>
            <p className="mt-6 max-w-2xl font-light text-muted" style={{ fontSize: "var(--text-base)", lineHeight: 1.5 }}>
              Websites and AI receptionists for small businesses. Your site answers
              customers at 2 a.m., in Spanish or English, and you wake up to booking
              requests instead of missed messages.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <AskAssistantButton
                prefill="What can an AI receptionist do for my business?"
                className="rounded-full bg-[#358087] px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
              >
                <span style={{ fontSize: "var(--text-sm)" }}>Try it: ask our assistant</span>
              </AskAssistantButton>
              <a
                href={`mailto:${site.email.hello}?subject=${encodeURIComponent("Services enquiry")}`}
                className="rounded-full border border-white/25 px-6 py-3 text-foreground transition-colors hover:border-white/60"
                style={{ fontSize: "var(--text-sm)" }}
              >
                Email us
              </a>
            </div>
          </Container>
        </section>

        {/* AI services */}
        <section id="ai" className="pb-20 md:pb-28">
          <Container>
            <h2 className="font-semibold tracking-tight text-foreground" style={{ fontSize: "var(--text-xl)" }}>
              <em className="font-normal italic">AI</em> that works the front desk
            </h2>
            <p className="mt-3 max-w-2xl font-light text-muted" style={{ fontSize: "var(--text-sm)", lineHeight: 1.5 }}>
              Built on Claude by Anthropic. Set up with your real prices, hours and
              policies. It only answers from those, and anything it doesn&apos;t know goes to you.
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {aiServices.map((s, i) => (
                <article
                  key={s.name}
                  className="flex flex-col rounded-2xl border border-white/10 bg-[#303030] p-6"
                  style={i === 0 ? { borderColor: "#358087", boxShadow: "0 0 0 1px #358087 inset" } : undefined}
                >
                  {i === 0 && (
                    <span className="mb-3 w-fit rounded-full bg-[#358087]/25 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-[#5AA1BA]">
                      Most popular
                    </span>
                  )}
                  <h3 className="font-medium text-foreground" style={{ fontSize: "var(--text-md)" }}>
                    {s.name}
                  </h3>
                  <p className="mt-1"><Price>{s.price}</Price></p>
                  <p className="mt-4 flex-1 font-light text-muted" style={{ fontSize: "var(--text-sm)", lineHeight: 1.5 }}>
                    {s.body}
                  </p>
                  {s.demo && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {s.demo.map((d) => (
                        <a
                          key={d.href}
                          href={d.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-white/20 px-3 py-1.5 text-xs text-foreground transition-colors hover:border-white/60"
                        >
                          {d.label} ↗
                        </a>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>

            <ol className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                ["1", "You send us your info", "Services, prices, hours, policies and common questions. A list or a phone photo is fine."],
                ["2", "We set it up", "Usually live in 1 to 3 days, on any site: WordPress, Wix, Squarespace or custom."],
                ["3", "You confirm bookings", "Requests come to your WhatsApp or email. You stay in control of your calendar."],
              ].map(([n, t, b]) => (
                <li key={n} className="flex gap-4">
                  <span className="font-light leading-none text-white" style={{ fontSize: "var(--text-xl)" }}>{n}</span>
                  <div>
                    <h4 className="font-medium text-foreground" style={{ fontSize: "var(--text-base)" }}>{t}</h4>
                    <p className="mt-1 font-light text-muted" style={{ fontSize: "var(--text-sm)", lineHeight: 1.5 }}>{b}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* Everything else */}
        <section id="all-services" className="pb-20 md:pb-28">
          <Container>
            <h2 className="font-semibold tracking-tight text-foreground" style={{ fontSize: "var(--text-xl)" }}>
              The rest of <em className="font-normal italic">online</em>
            </h2>
            <div className="mt-8 space-y-12">
              {serviceGroups.map((g) => (
                <div key={g.id}>
                  <h3 className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">{g.title}</h3>
                  <ul>
                    {g.items.map((s) => <Row key={s.name} s={s} />)}
                  </ul>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Bundles */}
        <section id="bundles" className="pb-20 md:pb-28">
          <Container>
            <h2 className="font-semibold tracking-tight text-foreground" style={{ fontSize: "var(--text-xl)" }}>
              Bundles
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {bundles.map((b) => (
                <div key={b.name} className="rounded-2xl border border-white/10 p-6">
                  <h3 className="font-medium text-foreground" style={{ fontSize: "var(--text-md)" }}>{b.name}</h3>
                  <p className="mt-1"><Price>{b.price}</Price></p>
                  <p className="mt-3 font-light text-muted" style={{ fontSize: "var(--text-sm)", lineHeight: 1.5 }}>{b.body}</p>
                </div>
              ))}
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-foreground" style={{ fontSize: "var(--text-sm)" }}>
              {promises.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: "#AB55A1" }} />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-4 font-light text-muted" style={{ fontSize: "var(--text-xs)" }}>
              Prices in EUR, VAT not included.
            </p>
          </Container>
        </section>

        {/* CTA */}
        <section className="pb-28">
          <Container>
            <div className="rounded-3xl p-8 md:p-14" style={{ background: GRADIENT }}>
              <h2 className="font-semibold tracking-tight text-white" style={{ fontSize: "var(--text-xl)", lineHeight: 1.1 }}>
                Not sure what you need?
              </h2>
              <p className="mt-3 max-w-xl text-white/85" style={{ fontSize: "var(--text-base)" }}>
                Ask the assistant. It&apos;s the same kind your customers would talk to.
              </p>
              <AskAssistantButton
                prefill="I'm not sure what I need. Can you help?"
                className="mt-6 rounded-full bg-white px-6 py-3 font-medium text-[#383838] transition-opacity hover:opacity-90"
              >
                <span style={{ fontSize: "var(--text-sm)" }}>Start a chat</span>
              </AskAssistantButton>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}
