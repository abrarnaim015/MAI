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
  const describedBy = [
    hint ? `${textareaId}-hint` : null,
    error ? `${textareaId}-error` : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={textareaId}
        className="block text-sm font-medium text-gray-900"
      >
        {label} (<span className="text-red-500">*</span>)
      </label>
      <textarea
        id={textareaId}
        rows={rows}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy || undefined}
        className={cn(
          "block w-full resize-y rounded-lg border bg-white px-4 py-3 text-sm text-gray-900 shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
          "border-gray-300 placeholder:text-gray-400",
          error && "border-red-500 focus:ring-red-500 focus:border-red-500",
          className,
        )}
        {...props}
      />
      {hint && !error && (
        <p id={`${textareaId}-hint`} className="text-xs text-gray-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${textareaId}-error`} className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
