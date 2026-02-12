import type { ContactRequest, ContactResponse, ContactErrorResponse } from "@/types/api";

const DEFAULT_API_BASE_URL = "http://localhost:8000";

function getApiBaseUrl() {
  // Exposed to the browser so the form can call the API directly.
  return process.env.NEXT_PUBLIC_API_BASE_URL || DEFAULT_API_BASE_URL;
}

export async function submitContactForm(
  payload: ContactRequest
): Promise<ContactResponse> {
  const response = await fetch(`${getApiBaseUrl()}/api/contacts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify(payload)
  });

  const data = (await response.json()) as ContactResponse;

  // Normalise Laravel validation errors into our expected shape.
  if (!response.ok) {
    // If the API did not follow our contract for some reason, fall back to a safe error shape.
    if (data.status !== "error" || typeof (data as ContactErrorResponse).errors !== "object") {
      return {
        status: "error",
        errors: {
          general: ["Unexpected error from server."]
        }
      };
    }
  }

  return data;
}

