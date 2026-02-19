import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="services" data-nav className="section-pad relative">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-10 h-64 w-64 bg-dot-grid opacity-20" />
        <div className="absolute left-0 bottom-0 h-40 w-40 rounded-full bg-accentOrange/10 blur-3xl" />
      </div>
      <div className="container-xl relative">
        <SectionHeader
          eyebrow="Services"
          title="Ai Powered Operational Intelligence"
          subtitle="Strategy, engineering, and continuous optimization for operational scale."
          titleClassName="hidden sm:block"
          subtitleClassName="hidden sm:block"
          className="mx-auto text-center lg:mx-0 lg:text-left"
        />
        <div className="h-4" />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal>
            <div className="card card-hover group relative overflow-hidden p-8">
              <div className="absolute left-6 top-0 h-1 w-14 rounded-full bg-accentOrange/80 transition-colors duration-300 group-hover:bg-accent" />
              <div className="bin bin-orange">Service 01</div>
              <h3 className="mt-3 text-2xl font-semibold text-text">
                Operational Intelligence Audit
              </h3>
              <ul className="mt-5 hidden list-disc space-y-2 pl-4 text-sm text-muted sm:block">
                <li>Process gap analysis</li>
                <li>Data readiness</li>
                <li>ROI model</li>
              </ul>
              <p className="mt-5 hidden text-sm italic text-text sm:block">
                Value first. Software second.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="card card-hover group relative overflow-hidden p-8">
              <div className="absolute left-6 top-0 h-1 w-14 rounded-full bg-accentOrange/80 transition-colors duration-300 group-hover:bg-accent" />
              <div className="bin bin-blue">Service 02</div>
              <h3 className="mt-3 text-2xl font-semibold text-text">
                Custom Ai Engineering
              </h3>
              <ul className="mt-5 hidden list-disc space-y-2 pl-4 text-sm text-muted sm:block">
                <li>Downtime reduction</li>
                <li>Cost optimization</li>
                <li>Energy efficiency</li>
              </ul>
              <p className="mt-5 hidden text-sm italic text-text sm:block">
                Built for your operations.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card card-hover group relative overflow-hidden p-8">
              <div className="absolute left-6 top-0 h-1 w-14 rounded-full bg-accentOrange/80 transition-colors duration-300 group-hover:bg-accent" />
              <div className="bin bin-green">Service 03</div>
              <h3 className="mt-3 text-2xl font-semibold text-text">
                Ai Optimization Platform
              </h3>
              <ul className="mt-5 hidden list-disc space-y-2 pl-4 text-sm text-muted sm:block">
                <li>Real-time dashboards</li>
                <li>Automated alerts</li>
                <li>Cloud scale</li>
              </ul>
              <p className="mt-5 hidden text-sm italic text-text sm:block">
                Intelligence that evolves.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="card card-hover group relative overflow-hidden p-8">
              <div className="absolute left-6 top-0 h-1 w-14 rounded-full bg-accentOrange/80 transition-colors duration-300 group-hover:bg-accent" />
              <div className="bin bin-purple">Service 04</div>
              <h3 className="mt-3 text-2xl font-semibold text-text">
                Executive Ai Advisory
              </h3>
              <ul className="mt-5 hidden list-disc space-y-2 pl-4 text-sm text-muted sm:block">
                <li>Quarterly reviews</li>
                <li>KPI governance</li>
                <li>Continuous uplift</li>
              </ul>
              <p className="mt-5 hidden text-sm italic text-text sm:block">
                Executive-level partnership.
              </p>
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
