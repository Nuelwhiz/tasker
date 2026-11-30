import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

interface EltaskLogoProps {
  href?: string;
  showText?: boolean;
  light?: boolean;
  size?: "sm" | "md" | "lg";
  onClick?: (e: React.MouseEvent) => void;
}

export function EltaskLogo({
  href = "/",
  showText = true,
  light = false,
  size = "md",
  onClick,
}: EltaskLogoProps) {
  const sizes = {
    sm: { container: "h-8 w-8", icon: "h-4 w-4", text: "text-lg" },
    md: { container: "h-10 w-10", icon: "h-5 w-5", text: "text-xl" },
    lg: { container: "h-12 w-12", icon: "h-6 w-6", text: "text-2xl" },
  };

  const s = sizes[size];

  return (
    <Link href={href} onClick={onClick} className="inline-flex items-center gap-2">
      <div
        className={`flex ${s.container} items-center justify-center rounded-xl ${
          light
            ? "bg-white text-primary"
            : "bg-primary text-primary-foreground"
        } shadow-md`}
      >
        <CheckCircle2 className={`${s.icon} stroke-2`} strokeWidth={2.5} />
      </div>

      {showText && (
        <span
          className={`font-bold tracking-tight ${s.text} ${
            light ? "text-white" : "text-foreground"
          }`}
        >
          Eltask
        </span>
      )}
    </Link>
  );
}
