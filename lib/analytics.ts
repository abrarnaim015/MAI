type AnalyticsEvent =
  | "form_start"
  | "form_submit"
  | "form_submit_success"
  | "form_submit_error";

type AnalyticsPayload = Record<string, unknown> | undefined;

function log(event: AnalyticsEvent, payload?: AnalyticsPayload) {
  // In a real app we'd ship this to an analytics provider.
  // For this exercise we keep it intentionally lightweight.
  // eslint-disable-next-line no-console
  console.log("[analytics]", event, payload ?? {});
}

let formStarted = false;

export function trackFormStart(context?: AnalyticsPayload) {
  if (formStarted) return;
  formStarted = true;
  log("form_start", context);
}

export function trackFormSubmit(context?: AnalyticsPayload) {
  log("form_submit", context);
}

export function trackFormSubmitSuccess(context?: AnalyticsPayload) {
  log("form_submit_success", context);
}

export function trackFormSubmitError(context?: AnalyticsPayload) {
  log("form_submit_error", context);
}

