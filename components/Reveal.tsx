"use client";

import { useEffect, useState } from "react";
import type { ComponentType, ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
}

export default function Reveal({ children, delay = 0 }: RevealProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [MotionDiv, setMotionDiv] = useState<ComponentType<any> | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    let active = true;
    if (!isMobile) {
      import("framer-motion").then((mod) => {
        if (active) setMotionDiv(() => mod.motion.div);
      });
    }
    return () => {
      active = false;
    };
  }, [isMobile]);

  if (isMobile || !MotionDiv) {
    return <div>{children}</div>;
  }

  return (
    <MotionDiv
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay }}
    >
      {children}
    </MotionDiv>
  );
}
