import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
};

export function Button({
  className,
  variant = "primary",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 shadow-sm";

  const variants: Record<"primary" | "ghost", string> = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-gray-400 disabled:text-gray-200",
    ghost:
      "border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-50 focus:ring-gray-500 disabled:cursor-not-allowed disabled:border-gray-200 disabled:text-gray-400",
  };

  return (
    <button className={cn(base, variants[variant], className)} {...props} />
  );
}
