import Reveal from "./Reveal";
import { stats } from "../data/siteData";

export default function StatsBand() {
  return (
    <section id="stats" className="py-0">
      <div className="container-xl">
        <div className="relative overflow-hidden rounded-[24px] bg-[var(--brand-blue)] px-8 py-10 text-white">
          <div className="relative grid gap-8 md:grid-cols-3">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.05}>
                <div>
                  <p className="text-3xl font-semibold sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm text-white/70">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
