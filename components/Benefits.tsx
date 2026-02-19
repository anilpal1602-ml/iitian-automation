import React from "react";
import {
  Activity,
  BarChart3,
  Battery,
  Camera,
  Flame,
  Gauge,
  LineChart,
  Megaphone,
  Rocket,
  Server,
  Sun,
  Truck,
  Users,
  Wrench,
  Zap
} from "lucide-react";
import type { ComponentType } from "react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import {
  energyBenefits,
  manufacturingBenefits,
  startupBenefits
} from "../data/siteData";

const manufacturingIcons = [Wrench, Camera, Gauge, Truck, Zap];
const energyIcons = [Battery, Flame, Activity, Sun, LineChart];
const startupIcons = [Users, BarChart3, Rocket, Megaphone, Server];

type BenefitItem = {
  title: string;
  description: string;
  impact: string;
  keywords: string;
};

type BenefitPair = {
  item: BenefitItem;
  Icon: ComponentType<{ className?: string }>;
};

function BenefitImage({ srcBase, alt }: { srcBase: string; alt: string }) {
  return (
    <picture>
      <source
        media="(min-width: 640px)"
        srcSet={`${srcBase}.avif`}
        type="image/avif"
      />
      <source
        media="(min-width: 640px)"
        srcSet={`${srcBase}.webp`}
        type="image/webp"
      />
      <img
        src="data:image/gif;base64,R0lGODlhAQABAAAAACw="
        alt={alt}
        className="h-full w-full object-cover"
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}

function BenefitStack({
  items,
  alignRight = false
}: {
  items: BenefitPair[];
  alignRight?: boolean;
}) {
  return (
    <div className="grid h-full auto-rows-fr gap-4 sm:gap-6">
      {items.map(({ item, Icon }) => {
        return (
          <div key={item.title}>
            <div className="rounded-[18px] border border-border bg-white px-5 py-4 sm:hidden">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-bg text-accentOrange">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-text">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{item.impact}</p>
                </div>
              </div>
            </div>

            <Reveal>
              <div className="card card-hover group relative hidden h-full min-h-[180px] p-5 sm:block">
                <div
                  className={`flex ${
                    alignRight ? "justify-end" : "justify-start"
                  }`}
                >
                  <div className="h-1 w-12 rounded-full bg-accentOrange/80 transition-colors duration-300 group-hover:bg-accent" />
                </div>
                <div
                  className={`mt-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-bg text-accentOrange transition-colors duration-300 group-hover:text-accent ${
                    alignRight ? "ml-auto" : ""
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-text">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm font-semibold text-text">
                  {item.impact}
                </p>
              </div>
            </Reveal>
          </div>
        );
      })}
    </div>
  );
}

export default function Benefits() {
  const filteredManufacturing = manufacturingBenefits.filter(
    (item) => item.title !== "Computer Vision Quality Inspection"
  );
  const filteredManufacturingIcons = manufacturingIcons.filter((_, index) => {
    const title = manufacturingBenefits[index]?.title;
    return title !== "Computer Vision Quality Inspection";
  });
  const filteredEnergy = energyBenefits.filter(
    (item) => item.title !== "SOC and SOH Estimation"
  );
  const filteredEnergyIcons = energyIcons.filter((_, index) => {
    const title = energyBenefits[index]?.title;
    return title !== "SOC and SOH Estimation";
  });
  const filteredStartup = startupBenefits.filter(
    (item) => item.title !== "Ai First Product Development"
  );
  const filteredStartupIcons = startupIcons.filter((_, index) => {
    const title = startupBenefits[index]?.title;
    return title !== "Ai First Product Development";
  });

  return (
    <section id="benefits" data-nav className="section-pad">
      <div className="container-xl">
        <SectionHeader
          eyebrow="Benefits"
          className="flex flex-col items-center text-center sm:items-start sm:text-left"
        />

        <div className="space-y-14">
          <div className="rounded-[28px] border border-border bg-white p-8 shadow-soft">
            <div className="flex flex-wrap items-center gap-3 lg:flex-nowrap">
              <span className="pill inline-flex">Ai for Manufacturing</span>
              <p className="hidden text-base font-semibold uppercase tracking-[0.2em] text-text sm:block lg:whitespace-nowrap">
                Industrial intelligence built for speed, precision, and resilience.
              </p>
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px_1fr] lg:items-stretch">
              <BenefitStack
                alignRight
                items={filteredManufacturing.map((item, index) => ({
                  item,
                  Icon: filteredManufacturingIcons[index]
                })).slice(0, Math.ceil(filteredManufacturing.length / 2))}
              />
              <div className="hidden h-full items-stretch justify-center sm:flex">
                <div className="h-full w-full overflow-hidden rounded-[24px] border border-border bg-white shadow-soft">
                  <BenefitImage srcBase="/manu" alt="Ai for Manufacturing" />
                </div>
              </div>
              <BenefitStack
                items={filteredManufacturing.map((item, index) => ({
                  item,
                  Icon: filteredManufacturingIcons[index]
                })).slice(Math.ceil(filteredManufacturing.length / 2))}
              />
            </div>
          </div>

          <div className="rounded-[28px] border border-border bg-white p-8 shadow-soft">
            <div className="flex flex-wrap items-center gap-3 lg:flex-nowrap">
              <span className="pill inline-flex">Ai for Energy and Battery Systems</span>
              <p className="hidden text-base font-semibold uppercase tracking-[0.2em] text-text sm:block lg:whitespace-nowrap">
                Performance, safety, and prediction across energy optimisation.
              </p>
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px_1fr] lg:items-stretch">
              <BenefitStack
                alignRight
                items={filteredEnergy.map((item, index) => ({
                  item,
                  Icon: filteredEnergyIcons[index]
                })).slice(0, Math.ceil(filteredEnergy.length / 2))}
              />
              <div className="hidden h-full items-stretch justify-center sm:flex">
                <div className="h-full w-full overflow-hidden rounded-[24px] border border-border bg-white shadow-soft">
                  <BenefitImage
                    srcBase="/energy"
                    alt="Ai for Energy and Battery Systems"
                  />
                </div>
              </div>
              <BenefitStack
                items={filteredEnergy.map((item, index) => ({
                  item,
                  Icon: filteredEnergyIcons[index]
                })).slice(Math.ceil(filteredEnergy.length / 2))}
              />
            </div>
          </div>

          <div className="rounded-[28px] border border-border bg-white p-8 shadow-soft">
            <div className="flex flex-wrap items-center gap-3 lg:flex-nowrap">
              <span className="pill inline-flex">Ai for Startups</span>
              <p className="hidden text-sm font-semibold uppercase tracking-[0.2em] text-text sm:block sm:text-base lg:whitespace-nowrap">
                Build intelligent products with less manpower and quick growth.
              </p>
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px_1fr] lg:items-stretch">
              <BenefitStack
                alignRight
                items={filteredStartup.map((item, index) => ({
                  item,
                  Icon: filteredStartupIcons[index]
                })).slice(0, Math.ceil(filteredStartup.length / 2))}
              />
              <div className="hidden h-full items-stretch justify-center sm:flex">
                <div className="h-full w-full overflow-hidden rounded-[24px] border border-border bg-white shadow-soft">
                  <BenefitImage srcBase="/startup" alt="Ai for Startups" />
                </div>
              </div>
              <BenefitStack
                items={filteredStartup.map((item, index) => ({
                  item,
                  Icon: filteredStartupIcons[index]
                })).slice(Math.ceil(filteredStartup.length / 2))}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
