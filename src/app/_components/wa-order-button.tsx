import { WhatsAppIcon } from "./icons";

interface WaOrderButtonProps {
  href: string;
  label?: string;
  size?: "sm" | "md" | "lg";
  variant?: "solid" | "outline";
  fullWidth?: boolean;
  className?: string;
}

export function WaOrderButton({
  href,
  label = "Order / Negosiasi via WhatsApp",
  size = "md",
  variant = "solid",
  fullWidth = false,
  className = "",
}: WaOrderButtonProps) {
  const sizeClasses =
    size === "lg"
      ? "h-12 px-6 text-sm font-semibold"
      : size === "sm"
        ? "h-9 px-3.5 text-xs font-semibold"
        : "h-11 px-5 text-sm font-semibold";

  const variantClasses =
    variant === "outline"
      ? "border border-whatsapp/40 bg-whatsapp/10 text-whatsapp hover:bg-whatsapp/15 dark:border-whatsapp/50 dark:text-emerald-300"
      : "bg-whatsapp text-whatsapp-foreground shadow-xs hover:bg-whatsapp-hover";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-xl transition-colors ${sizeClasses} ${variantClasses} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      <WhatsAppIcon className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
