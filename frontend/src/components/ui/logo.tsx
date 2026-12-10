import { cn } from "../../lib/utils";

export const BRAND = "HydroSentinel";

export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src="/logo-mark.png"
      alt=""
      width={28}
      height={28}
      draggable={false}
      className={cn("size-7 shrink-0 select-none", className)}
    />
  );
}

export function Logo({ className, href = "#/" }: { className?: string; href?: string }) {
  return (
    <a
      href={href}
      className={cn("flex items-center gap-2.5 text-[15px] font-semibold tracking-tight", className)}
    >
      <LogoMark />
      {BRAND}
    </a>
  );
}
