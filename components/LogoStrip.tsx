import Reveal from "./Reveal";
import { logos } from "../data/siteData";

export default function LogoStrip() {
  return (
    <section id="logos" className="section-pad">
      <div className="container-xl">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">
            Trusted by teams who value execution
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {logos.map((logo) => (
            <Reveal key={logo}>
              <div className="card card-hover flex h-16 items-center justify-center text-sm font-semibold text-muted">
                {logo}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
