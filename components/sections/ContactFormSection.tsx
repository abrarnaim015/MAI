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
import Image from "next/image";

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
  } else if (
    values.phone.trim().length < 8 ||
    values.phone.trim().length > 15
  ) {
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
    <form
      noValidate
      onSubmit={handleSubmit}
      className="space-y-5"
      aria-describedby={
        submitError ? "form-error" : submitSuccess ? "form-success" : undefined
      }
    >
      <Input
        name="name"
        label="Name"
        autoComplete="name"
        placeholder="Enter Your Full Name"
        value={values.name}
        onChange={handleChange("name")}
        onBlur={handleBlur("name")}
        error={showError("name") ? errors.name : undefined}
      />

      <Input
        name="phone"
        type="tel"
        label="Phone Number"
        autoComplete="tel"
        inputMode="numeric"
        placeholder="Enter Your Phone Number"
        value={values.phone}
        onChange={handleChange("phone")}
        onBlur={handleBlur("phone")}
        error={showError("phone") ? errors.phone : undefined}
      />

      <Input
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        placeholder="Enter Your Email"
        value={values.email}
        onChange={handleChange("email")}
        onBlur={handleBlur("email")}
        error={showError("email") ? errors.email : undefined}
      />

      <Textarea
        name="message"
        label="Message"
        placeholder="Enter Your Message"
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

      <div className="mt-3 pt-3 border-t border-gray-100">
        <button
          type="submit"
          disabled={!isValid || submitting}
          className="inline-flex items-center gap-2 rounded-full hover:bg-slate-50 text-black border border- px-4 py-2 text-sm font-medium transition-colors shadow-sm"
        >
          {submitting ? "Sending..." : "Submit Message"}
          <Image
            src="/contactUsBtn.svg"
            alt="contactUsBtn"
            width={18}
            height={18}
            priority
            className="w-auto"
          />
        </button>
      </div>

      {submitError && (
        <div
          id="form-error"
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {submitError}
        </div>
      )}

      {submitSuccess && !submitError && (
        <div
          id="form-success"
          role="status"
          className="rounded-md border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-800"
        >
          Thanks for reaching out. We&apos;ll review your message and get back
          to you soon.
        </div>
      )}
    </form>
  );
}
