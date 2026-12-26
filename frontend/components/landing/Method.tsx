const STEPS = [
  {
    title: "Define",
    body: "We pressure-test the idea, map the scope, and agree on what “done” looks like before a line of code is written.",
  },
  {
    title: "Design",
    body: "Interface and flows come first. We prototype the real thing, so decisions are made on screens — not buried in documents.",
  },
  {
    title: "Build",
    body: "We ship in short cycles. You see working software every week, not a status report every month.",
  },
  {
    title: "Ship & operate",
    body: "We launch to the App Store or the web, then stay on to monitor, fix, and iterate long after go-live.",
  },
];

export function Method() {
  return (
    <section
      id="method"
      className="scroll-mt-16 border-t border-border bg-surface-2/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-8xl px-6 sm:px-8 lg:px-16">
        <h2 className="max-w-2xl text-balance text-section font-semibold text-foreground">
          A studio you can watch work.
        </h2>
        <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="border-t border-foreground/25 pt-5">
              <h3 className="text-xl font-semibold text-foreground">
                <span className="mr-2 tabular-nums text-signal">{i + 1}</span>
                {step.title}
              </h3>
              <p className="mt-2.5 max-w-[46ch] text-base leading-relaxed text-muted-foreground">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
