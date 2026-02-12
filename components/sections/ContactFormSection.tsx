"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { submitContactForm } from "@/lib/api";
import {
  trackFormStart,
  trackFormSubmit,
  trackFormSubmitSuccess,
  trackFormSubmitError,
} from "@/lib/analytics";

type ContactFormValues = {
  name: string;
  email: string;
  phone: string;
  message: string;
  // Honeypot is kept in state but not exposed to real users.
  honeypot: string;
};

type ContactFormField = keyof Omit<ContactFormValues, "honeypot">;
type ContactFormErrors = Partial<Record<ContactFormField, string>>;

function validate(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else if (!/^\d+$/.test(values.phone.trim())) {
    errors.phone = "Phone number can contain digits only.";
  } else if (values.phone.trim().length < 8 || values.phone.trim().length > 15) {
    errors.phone = "Phone number must be between 8 and 15 digits.";
  }

  if (!values.message.trim()) {
    errors.message = "Please share a short message.";
  } else if (values.message.trim().length < 10) {
    errors.message = "A bit more detail helps us respond meaningfully.";
  }

  return errors;
}

export function ContactFormSection() {
  const initialValues: ContactFormValues = {
    name: "",
    email: "",
    phone: "",
    message: "",
    honeypot: "",
  };

  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [touched, setTouched] = useState<
    Partial<Record<ContactFormField, boolean>>
  >({});
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const isValid = useMemo(() => {
    const currentErrors = validate(values);
    return Object.keys(currentErrors).length === 0;
  }, [values]);

  // Automatically hide the success message after ~3 seconds.
  useEffect(() => {
    if (!submitSuccess) return;

    const timeoutId = window.setTimeout(() => {
      setSubmitSuccess(false);
    }, 3000);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [submitSuccess]);

  const showError = (field: ContactFormField) =>
    Boolean(touched[field] && errors[field]);

  const handleChange =
    (field: ContactFormField) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (!touched[field]) {
        setTouched((prev) => ({ ...prev, [field]: true }));
        trackFormStart({ field });
      }
      const nextValues = { ...values, [field]: event.target.value };
      setValues(nextValues);
      // Always recompute the full error state from the latest values so that
      // previously invalid fields are cleared once they become valid.
      setErrors(validate(nextValues));
    };

  const handleBlur = (field: ContactFormField) => () => {
    if (!touched[field]) {
      setTouched((prev) => ({ ...prev, [field]: true }));
      trackFormStart({ field });
    }
    const validationErrors = validate(values);
    // Replace the entire error map so fixed fields lose their error messages.
    setErrors(validationErrors);
  };

  const handleSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const validationErrors = validate(values);
      setErrors(validationErrors);
      setTouched({
        name: true,
        email: true,
        phone: true,
        message: true,
      });

      if (Object.keys(validationErrors).length > 0) {
        setSubmitError("Please fix the highlighted fields and try again.");
        trackFormSubmitError({ reason: "validation_failed" });
        return;
      }

      setSubmitError(null);
      setSubmitSuccess(false);
      setSubmitting(true);
      trackFormSubmit();

      try {
        const response = await submitContactForm(values);

        if (response.status === "error") {
          // Map backend validation errors onto the corresponding fields.
          const fieldErrors: ContactFormErrors = {};
          for (const [field, messages] of Object.entries(response.errors)) {
            if (["name", "email", "phone", "message"].includes(field)) {
              fieldErrors[field as ContactFormField] = messages[0];
            }
          }
          setErrors((prev) => ({ ...prev, ...fieldErrors }));

          const generalMessage =
            response.errors.general?.[0] ??
            "We couldn’t submit your message. Please review the fields and try again.";
          setSubmitError(generalMessage);
          trackFormSubmitError({
            reason: "api_error",
            fields: Object.keys(fieldErrors),
          });
          return;
        }

        setSubmitSuccess(true);
        // After a successful submission, clear the form back to its initial state
        // and reset client-side validation state so the user sees a fresh form.
        setValues(initialValues);
        setTouched({});
        setErrors({});
        trackFormSubmitSuccess();
      } catch (error) {
        console.error(error);
        setSubmitError("Unexpected error. Please try again in a moment.");
        trackFormSubmitError({ reason: "unexpected_error" });
      } finally {
        setSubmitting(false);
      }
    },
    [values],
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-slate-800 bg-slate-950"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-10 sm:px-6 sm:py-16">
        <div className="max-w-prose space-y-2">
          <h2
            id="contact-heading"
            className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl"
          >
            Share a few details and we&apos;ll follow up.
          </h2>
          <p className="text-sm text-slate-300 sm:text-base">
            This form should take under a minute. We&apos;ll use your answers to
            route you to the right person on our side.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-lg shadow-slate-950/40 sm:p-6">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="space-y-4"
            aria-describedby={
              submitError
                ? "form-error"
                : submitSuccess
                  ? "form-success"
                  : undefined
            }
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                name="name"
                label="Name"
                autoComplete="name"
                value={values.name}
                onChange={handleChange("name")}
                onBlur={handleBlur("name")}
                error={showError("name") ? errors.name : undefined}
              />
              <Input
                name="email"
                type="email"
                label="Work email"
                autoComplete="email"
                value={values.email}
                onChange={handleChange("email")}
                onBlur={handleBlur("email")}
                error={showError("email") ? errors.email : undefined}
              />
            </div>

            <Input
              name="phone"
              type="tel"
              label="Phone"
              autoComplete="tel"
              inputMode="numeric"
              value={values.phone}
              onChange={handleChange("phone")}
              onBlur={handleBlur("phone")}
              error={showError("phone") ? errors.phone : undefined}
            />

            <Textarea
              name="message"
              label="How can we help?"
              hint="For example: role, team size, timeline, and any context that matters."
              value={values.message}
              onChange={handleChange("message")}
              onBlur={handleBlur("message")}
              error={showError("message") ? errors.message : undefined}
            />

            {/* Honeypot field: visually hidden from real users but present in the DOM.
                Bots that fill every input are likely to populate this field, which
                will trigger our Laravel anti-spam validation. */}
            <div aria-hidden="true" className="hidden">
              <label htmlFor="honeypot">Leave this field empty</label>
              <input
                id="honeypot"
                name="honeypot"
                type="text"
                autoComplete="off"
                tabIndex={-1}
                value={values.honeypot}
                onChange={(event) =>
                  setValues((prev) => ({
                    ...prev,
                    honeypot: event.target.value,
                  }))
                }
              />
            </div>

            <div className="space-y-2">
              <Button
                type="submit"
                disabled={!isValid || submitting}
                className="w-full sm:w-auto"
              >
                {submitting ? "Sending..." : "Send message"}
              </Button>

              <p className="text-xs text-slate-400">
                We&apos;ll only use your details to respond to this inquiry.
              </p>
            </div>

            {submitError && (
              <div
                id="form-error"
                role="alert"
                className="rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-200"
              >
                {submitError}
              </div>
            )}

            {submitSuccess && !submitError && (
              <div
                id="form-success"
                role="status"
                className="rounded-md border border-teal-500/40 bg-teal-500/10 px-3 py-2 text-xs text-teal-200"
              >
                Thanks for reaching out. We&apos;ll review your message and get
                back to you soon.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
