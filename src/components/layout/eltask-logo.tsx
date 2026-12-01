import Link from "next/link";

interface EltaskLogoProps {
  href?: string;
  showText?: boolean;
  light?: boolean;
  size?: "sm" | "md" | "lg";
  rounded?: boolean;
  onClick?: (e: React.MouseEvent) => void;
}

export function EltaskLogo({
  href = "/",
  showText = true,
  light = false,
  size = "md",
  rounded = true,
  onClick,
}: EltaskLogoProps) {
  const sizes = {
    sm: { container: "h-8 w-8", text: "text-lg" },
    md: { container: "h-10 w-10", text: "text-xl" },
    lg: { container: "h-12 w-12", text: "text-2xl" },
  };

  const s = sizes[size];
  const shape = rounded ? "rounded-xl" : "rounded-none";
  const imgShape = rounded ? "rounded-lg" : "rounded-none";

  return (
    <Link href={href} onClick={onClick} className="inline-flex items-center gap-2">
      {showText ? (
        <div
          className={`flex ${s.container} items-center justify-center ${shape} ${
            light
              ? "bg-white text-primary"
              : "bg-primary text-primary-foreground"
          } shadow-md`}
        >
          <img
            src="/eltask-logo.jpg"
            alt="Eltask Logo"
            width="24"
            height="24"
            className={imgShape}
          />
        </div>
      ) : (
        <div
          className={`flex ${s.container} items-center justify-center ${shape} ${
            light
              ? "bg-white text-primary"
              : "bg-primary text-primary-foreground"
          } shadow-md`}
        >
          <img
            src="/eltask-logo.jpg"
            alt="Eltask Logo"
            width="24"
            height="24"
            className={imgShape}
          />
        </div>
      )}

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
