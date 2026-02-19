import { Brain, Bot, LineChart, Network } from "lucide-react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { expertise } from "../data/siteData";

const icons = [Brain, Bot, Network, LineChart];

export default function ExpertiseGrid() {
  return (
    <section id="expertise" data-nav className="section-pad">
      <div className="container-xl">
        <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:items-start">
          <div className="lg:sticky lg:top-28 text-center lg:text-left">
            <SectionHeader
              eyebrow="Expertise"
              title="Specialized capability across Ai, data, and operations"
              subtitle="Strategy, engineering, and continuous improvement delivered as a unified operating model."
              className="mx-auto lg:mx-0"
              titleClassName="hidden sm:block"
              subtitleClassName="hidden sm:block"
            />
          </div>
          <div className="w-full">
            <div className="flex flex-col gap-4 sm:hidden">
              {expertise.map((item, index) => {
                const Icon = icons[index];
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-[18px] border border-border bg-white px-5 py-4 text-text"
                  >
                    <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-bg text-accentOrange">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold">{item.title}</h3>
                      <p className="mt-1 text-sm text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="hidden gap-6 sm:grid sm:grid-cols-2">
              {expertise.map((item, index) => {
                const Icon = icons[index];
                return (
                  <Reveal key={item.title} delay={index * 0.05}>
                    <div className="card card-hover group relative overflow-hidden p-6">
                      <div className="absolute left-6 top-0 h-1 w-16 rounded-full bg-accentOrange/80 transition-colors duration-300 group-hover:bg-accent" />
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-bg text-accentOrange transition-colors duration-300 group-hover:text-accent">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-6 text-xl font-semibold text-text">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm text-muted">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
