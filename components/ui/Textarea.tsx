import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
  hint?: string;
};

export function Textarea({
  id,
  label,
  error,
  hint,
  className,
  rows = 4,
  ...props
}: TextareaProps) {
  const textareaId =
    id ?? props.name ?? `field-${label.replace(/\s+/g, "-").toLowerCase()}`;
  const describedBy = [hint ? `${textareaId}-hint` : null, error ? `${textareaId}-error` : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={textareaId}
        className="block text-xs font-medium text-slate-200 sm:text-sm"
      >
        {label}
      </label>
      <textarea
        id={textareaId}
        rows={rows}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy || undefined}
        className={cn(
          "block w-full resize-y rounded-md border bg-slate-950 px-3 py-2 text-sm text-slate-50 shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950",
          "border-slate-700 placeholder:text-slate-500",
          error && "border-red-500 focus-visible:ring-red-400",
          className
        )}
        {...props}
      />
      {hint && !error && (
        <p id={`${textareaId}-hint`} className="text-xs text-slate-400">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${textareaId}-error`} className="text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

