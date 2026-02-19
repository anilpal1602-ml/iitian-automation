import Image from "next/image";

interface BrandLogoProps {
  className?: string;
  priority?: boolean;
  variant?: "dark" | "light";
}

export default function BrandLogo({
  className = "",
  priority = false,
  variant = "dark"
}: BrandLogoProps) {
  const src = variant === "light" ? "/logo_w.png" : "/logo2.png";
  return (
    <div className={`flex items-center gap-3 ${className}`.trim()}>
      <Image
        src={src}
        alt="IITIAN Automation logo"
        width={250}
        height={80}
        className="h-20 w-auto"
        priority={priority}
      />
    </div>
  );
}
