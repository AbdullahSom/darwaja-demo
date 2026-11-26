import type { ReactNode } from "react";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface Props {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  size?: "sm" | "md";
  className?: string;
}

export function WhatsAppButton({
  href,
  children,
  variant = "solid",
  size = "md",
  className = "",
}: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors";
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
  };
  const variants = {
    solid: "bg-[#128c7e] text-white hover:bg-[#0f7a6d]",
    outline:
      "border border-[#128c7e] text-[#0f6e62] hover:bg-[#128c7e] hover:text-white",
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5" />
      {children}
    </a>
  );
}
