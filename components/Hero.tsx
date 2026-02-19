"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Reveal from "./Reveal";
import { stats } from "../data/siteData";

function useInViewOnce(ref: React.RefObject<Element>, amount = 0.6) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || inView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: amount }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, amount, inView]);

  return inView;
}

function AnimatedStatValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInViewOnce(ref, 0.6);

  const parsed = useMemo(() => {
    const match = value.match(/^([^0-9]*)([0-9]+)(.*)$/);
    if (!match) {
      return { prefix: "", number: null, suffix: value };
    }
    return {
      prefix: match[1],
      number: Number(match[2]),
      suffix: match[3]
    };
  }, [value]);

  const [display, setDisplay] = useState(parsed.number ?? 0);

  useEffect(() => {
    if (!isInView || parsed.number === null) return;
    let frame = 0;
    const duration = 800;
    const start = performance.now();

    const animate = (time: number) => {
      const progress = Math.min((time - start) / duration, 1);
      const nextValue = Math.round(parsed.number * progress);
      setDisplay(nextValue);
      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [isInView, parsed.number]);

  if (parsed.number === null) {
    return <span ref={ref}>{value}</span>;
  }

  return (
    <span ref={ref}>
      {parsed.prefix}
      {display}
      {parsed.suffix}
    </span>
  );
}

export default function Hero() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const cardClass =
    "w-full max-w-[420px] overflow-hidden rounded-[32px] border border-border bg-white shadow-none sm:max-w-[1200px] sm:rounded-[28px]";

  const cardContent = (
    <>
      <div className="relative w-full overflow-hidden rounded-t-[32px] sm:rounded-t-[28px]">
        <Image
          src="/hero_mobile_720.webp"
          alt="Hero background"
          width={720}
          height={1080}
          className="h-auto w-full sm:hidden"
          sizes="(max-width: 640px) 100vw, 0px"
          unoptimized
          priority
        />
        <Image
          src="/hero.webp"
          alt="Hero background"
          width={1600}
          height={900}
          className="hidden h-auto w-full sm:block"
          sizes="(max-width: 640px) 0px, 100vw"
          unoptimized
        />
        <div className="absolute inset-0 z-10 flex flex-col gap-8 px-6 pb-10 pt-8 sm:gap-0 sm:justify-between sm:px-8 sm:pb-8 sm:pt-8 lg:px-12 lg:pb-12 lg:pt-12">
          <div className="max-w-3xl text-white">
            <Reveal>
              <span className="hidden items-center gap-2 rounded-full border border-border/60 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-text sm:inline-flex sm:border-white/25 sm:bg-white/10 sm:text-white/90 sm:backdrop-blur">
                <Sparkles className="h-4 w-4 text-accentOrange" />
                Ai & Operations Consultancy
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-32 hidden max-w-xl text-3xl font-semibold leading-[1.05] tracking-tight text-white sm:block sm:mt-6 sm:text-5xl lg:text-6xl">
                Transforming
                <br />
                Manual
                <br />
                Processes Into
                <br />
                Intelligent Workflows
              </h1>
            </Reveal>
          </div>

          <div className="max-w-2xl text-white">
            <Reveal delay={0.15}>
              <p className="hidden text-base text-white/80 sm:block sm:text-lg sm:text-deepBlue">
                Ai-driven operational intelligence for manufacturing, energy,
                and high-growth startups.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-6 hidden flex-wrap items-end gap-4 sm:flex">
                <a href="#contact" className="btn-primary">
                  Contact
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="relative z-10 -mt-10 mx-4 rounded-[28px] bg-white text-text shadow-soft sm:mx-0 sm:mt-0 sm:rounded-none sm:bg-deepBlue sm:text-white">
        <div className="mx-auto max-w-[1200px] px-6 py-7 sm:px-8 sm:py-8">
          <div className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-6 sm:hidden">
            <div>
              <p className="text-3xl font-semibold">
                {stats[0]?.value}
              </p>
              <p className="mt-2 text-sm text-muted">Yrs Exp.</p>
            </div>
            <div className="row-span-2 self-center text-right">
              <p className="text-xl font-semibold uppercase leading-snug text-text">
                TRANSFORMATION BY IITIAN AUTOMATION
              </p>
              <p className="mt-2 text-xs font-medium text-muted">
                Ai-driven operational intelligence for manufacturing, energy,
                and high-growth startups.
              </p>
            </div>
            <div>
              <p className="text-3xl font-semibold">
                {stats[1]?.value}
              </p>
              <p className="mt-2 text-sm text-muted">Project del.</p>
            </div>
          </div>

          <div className="hidden gap-6 sm:grid sm:grid-cols-2 sm:gap-8 md:grid-cols-3 md:gap-10">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} delay={0.1 + index * 0.05}>
                <div>
                  <p className="text-3xl font-semibold sm:text-4xl">
                    <AnimatedStatValue value={stat.value} />
                  </p>
                  <p className="mt-2 text-sm text-white/70">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  return (
    <section
      id="home"
      data-nav
      className="relative scroll-mt-24 overflow-hidden pt-0 sm:pt-8"
    >
      <div className="mx-auto flex w-full justify-center px-6 pb-0">
        <div className={cardClass}>{cardContent}</div>
      </div>
    </section>
  );
}
