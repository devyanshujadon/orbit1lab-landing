export const CONTACT_EMAIL = "connect@orbit1lab.com";

// Public Web3Forms access key (made for client-side use). Get one free at
// web3forms.com by entering CONTACT_EMAIL; submissions arrive in that inbox.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export interface Enquiry {
  subject: string;
  name?: string;
  email: string;
  company?: string;
  message: string;
  /** Honeypot. Real visitors never fill it; Web3Forms drops anything that does. */
  botcheck?: boolean;
}

/** Sends the enquiry to CONTACT_EMAIL. Resolves false when it could not be sent. */
export async function sendEnquiry(enquiry: Enquiry): Promise<boolean> {
  if (!ACCESS_KEY) return false;
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        from_name: "Orbit1Lab website",
        ...enquiry,
        botcheck: enquiry.botcheck ?? false,
      }),
    });
    const data = await res.json().catch(() => null);
    return res.ok && data?.success === true;
  } catch {
    return false;
  }
}

/** Fallback: opens the visitor's email app with the enquiry filled in. */
export function openMailto(subject: string, body: string) {
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}
