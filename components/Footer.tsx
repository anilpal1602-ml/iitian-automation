import Image from "next/image";
import { contactDetails } from "../data/siteData";

export default function Footer() {
  const emailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    contactDetails.email
  )}`;

  return (
    <footer className="border-t border-border bg-white/70 py-8">
      <div className="container-xl flex flex-col items-center gap-6 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center">
        <div className="flex w-full items-center justify-center md:justify-start">
          <Image
            src="/logo2.png"
            alt="IITIAN Automation logo"
            width={640}
            height={192}
            className="h-40 w-auto"
          />
        </div>
        <p className="text-center text-xs text-muted">
          © 2026 IITIAN Automation. All rights reserved.
        </p>
        <div className="flex w-full justify-center md:justify-end">
          <a href={emailHref} className="btn-primary" target="_blank" rel="noreferrer">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
