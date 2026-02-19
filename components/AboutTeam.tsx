import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";

export default function AboutTeam() {
  return (
    <section id="about" data-nav className="section-pad relative">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-24 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />
      </div>
      <div className="container-xl relative">
        <SectionHeader
          eyebrow="Tech Leads"
          title="Meet the Core Team"
          className="mx-auto w-full max-w-none text-center sm:max-w-3xl lg:mx-0 lg:text-left"
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="card relative p-7 pl-8">
              <div className="absolute left-3 top-6 h-16 w-1 rounded-full bg-accentOrange" />
              <h3 className="text-center text-xl font-semibold text-text sm:text-left">Robince Kumar</h3>
              <p className="mt-2 text-sm text-muted">
                IIT Bombay, Ex Sony Japan
              </p>
              <p className="mt-3 text-sm text-muted">
                Your Ai partner for digital transformation
              </p>
              <div className="mt-4 space-y-2 text-sm text-muted">
                <p>- 6+ years in Ai, GenAI and full stack</p>
                <p>- 40+ real-world projects delivered</p>
                <p>- Projects delivered: Japan, India</p>
              </div>
              <div className="mt-4 text-sm text-muted">
                <span className="font-semibold text-text">Specializations:</span>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>Ai automation for operations</li>
                  <li>Custom GenAI for business workflows</li>
                  <li>End to end product development</li>
                </ul>
              </div>
              <p className="mt-4 text-sm italic text-muted">
                “Turning ideas into scalable Ai solutions”
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="card relative p-7 pl-8">
              <div className="absolute left-3 top-6 h-16 w-1 rounded-full bg-accentOrange" />
              <h3 className="text-center text-xl font-semibold text-text sm:text-left">Anil Pal</h3>
              <p className="mt-2 text-sm text-muted">IIT Bombay, Ex. VVF India</p>
              <p className="mt-3 text-sm text-muted">
                Driving business growth with data and Ai
              </p>
              <div className="mt-4 space-y-2 text-sm text-muted">
                <p>- 6+ years in Ai, Data Analysis</p>
                <p>- 20+ real-world projects delivered</p>
                <p>- Projects delivered: Indonesia, India</p>
              </div>
              <div className="mt-4 text-sm text-muted">
                <span className="font-semibold text-text">Specializations:</span>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>Data analysis and machine learning</li>
                  <li>Process optimisation and operations transformation</li>
                  <li>Six Sigma driven improvement</li>
                </ul>
              </div>
              <p className="mt-4 text-sm italic text-muted">
                “Helping companies turn data into measurable business value”
              </p>
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
