import { ButtonLink, Container, PageIntro, SectionHeading } from "../../../components/ui";
import { person } from "../../../lib/site";
import { createMetadata } from "../../../lib/seo";

const bookingUrl = "https://calendly.com/pradeepdahiya-scotitech/30min";

const offers = [
  {
    title: "AI strategy and adoption",
    format: "Fixed scope, then monthly if you want it",
    featured: true,
    body:
      "Where AI genuinely helps your business, and where it doesn't. Which data can safely go where, buying versus building, private or self-hosted options, and the controls a customer, buyer or auditor will ask about.",
    outcome: "A practical AI plan: the first use cases, the data rules, the tools, and the order to roll them out."
  },
  {
    title: "Architecture review",
    format: "Fixed scope, usually one to two weeks",
    body:
      "An independent look at an app or platform before you scale it, rebuild it or hand it to a new team. Structure, security, reliability and cost.",
    outcome: "A written report: what is sound, what is risky, and the order to fix it in."
  },
  {
    title: "Company devices and security basics",
    format: "Fixed scope",
    body:
      "How your team's iPhones, iPads, Macs and Windows PCs are set up, kept up to date and handed back, and what Cyber Essentials expects of them.",
    outcome: "A short plan for new starters, leavers and lost devices that a small team can actually follow."
  },
  {
    title: "Mobile app delivery",
    format: "Fixed scope or a few sessions",
    body:
      "Getting iOS apps to the right people: App Store, TestFlight, Custom Apps through Apple Business, and releases that don't break on a Friday.",
    outcome: "A release route that fits your app, your users and Apple's rules."
  },
  {
    title: "Technical advisor",
    format: "Monthly, a few hours a month",
    body:
      "For founders and owners without a senior technical person: a sounding board for build-or-buy decisions, supplier quotes, hiring and roadmaps.",
    outcome: "Decisions made with someone who has built and run production software."
  }
];

const steps = [
  {
    title: "A 30-minute call",
    body: "Free. You explain the problem; I tell you honestly whether I'm the right person."
  },
  {
    title: "A written proposal",
    body: "What I'll look at, what you'll get, how long it takes and a fixed price, agreed before any work starts."
  },
  {
    title: "The work, in writing",
    body: "Reviews end in a written report you can share with your team, your board or a supplier."
  }
];

const fit = {
  good: [
    "Small and growing companies without a senior technical lead",
    "Founders about to commit to a build, a rebuild or a supplier",
    "Teams shipping iOS apps, or managing Apple and Windows devices",
    "Leaders who want to use AI without losing control of their data",
    "Owners preparing for Cyber Essentials or a customer's security questionnaire"
  ],
  notFit: [
    "Building your app for you: I advise and review, I don't take on build projects",
    "Formal certification or audit sign-off",
    "Large enterprise programmes that need a consulting firm"
  ]
};

export const metadata = createMetadata({
  title: "Technical and AI advisory | Pradeep Dahiya",
  description:
    "Independent technical and AI advice from Pradeep Dahiya, with 15 years’ experience in software: AI strategy and adoption, architecture reviews, company devices and security basics, mobile app delivery and an on-call advisor.",
  path: "/advisory"
});

export default function AdvisoryPage() {
  return (
    <>
      <PageIntro
        eyebrow="Technical and AI advisory"
        title="A senior technical and AI opinion, without hiring one."
        lead="I have 15 years’ experience in software: building production systems, leading iOS teams and, as founder of ScotiTech, designing private AI systems and leading product architecture. I help companies make technology and AI decisions they won’t regret."
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href={bookingUrl} target="_blank" rel="noopener noreferrer">
            Book a 30-minute call ↗
          </ButtonLink>
          <ButtonLink href={`mailto:${person.email}?subject=Technical%20advisory`} variant="secondary">
            Email me
          </ButtonLink>
        </div>
        <p className="mt-5 text-[15px] text-muted">The first call is free and comes with no obligation.</p>
      </PageIntro>

      <section className="border-t border-line bg-surface py-20 md:py-24">
        <Container>
          <SectionHeading eyebrow="What I offer" title="Five ways to work together." />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {offers.map((offer) => (
              <div
                key={offer.title}
                className={`rounded-[22px] border bg-canvas p-7 ${offer.featured ? "border-brand md:col-span-2 md:p-9" : "border-line"}`}
              >
                <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">{offer.format}</p>
                <h2 className="mt-3 text-[22px] font-semibold text-strong">{offer.title}</h2>
                <p className="mt-3 text-[16px] leading-7">{offer.body}</p>
                <p className="mt-4 text-[15px] leading-6 text-strong">
                  <span className="font-semibold">You get: </span>
                  {offer.outcome}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container>
          <SectionHeading eyebrow="How it works" title="Clear scope, fixed price, written output." />
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-[22px] border border-line bg-surface p-7">
                <p className="font-display text-[32px] text-brand">{index + 1}</p>
                <h3 className="mt-2 text-[18px] font-semibold text-strong">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-6">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line bg-surface py-20 md:py-24">
        <Container>
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">A good fit</p>
              <ul className="mt-4 space-y-2.5 text-[16px]">
                {fit.good.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">Not what I do</p>
              <ul className="mt-4 space-y-2.5 text-[16px]">
                {fit.notFit.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-16 rounded-[22px] border border-line bg-canvas p-8 md:p-10">
            <h2 className="font-display text-[28px] leading-tight text-strong md:text-[36px]">
              Not sure if it&rsquo;s worth a call?
            </h2>
            <p className="mt-4 max-w-2xl text-[17px] leading-7">
              Send two lines about the decision you&rsquo;re facing. If I&rsquo;m not the right person, I&rsquo;ll say so and try to point you to someone who is.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href={bookingUrl} target="_blank" rel="noopener noreferrer">
                Book a 30-minute call ↗
              </ButtonLink>
              <ButtonLink href={person.linkedin} variant="secondary">
                LinkedIn ↗
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
