export type ContactRequest = {
  name: string;
  email: string;
  phone: string;
  message: string;
  // Honeypot should always be empty for legitimate users.
  honeypot?: string;
};

export type ContactSuccessResponse = {
  status: "success";
  contact_id: number;
  message: string;
};

export type ContactErrorResponse = {
  status: "error";
  errors: Record<string, string[]>;
};

export type ContactResponse = ContactSuccessResponse | ContactErrorResponse;

