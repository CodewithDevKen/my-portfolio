export function About() {
  return (
    <section id="about" className="grid gap-x-10 gap-y-6 pt-32 lg:grid-cols-[200px_1fr]">
      <h2 className="mt-1.5 text-xl font-medium">About</h2>
      <div className="max-w-[860px] text-muted">
        <p className="mb-7 text-[clamp(22px,2.6vw,32px)] leading-[1.4] tracking-[-0.015em]">
          I&apos;m a Technical Support Engineer at <span className="text-ink">zerohash</span>, a crypto
          infrastructure company. I help business clients solve API, transaction and data issues, using{' '}
          <span className="text-ink">SQL, Postman and Grafana</span> to find the root cause.
        </p>
        <p className="max-w-[640px] text-[19px]">
          I studied Computer Engineering and worked as a developer before this, so I can read the code as well
          as the ticket. In my own time I build{' '}
          <span className="text-ink">apps that connect to real hardware</span>, from parking sensors to my
          aquarium.
        </p>
      </div>
    </section>
  );
}
