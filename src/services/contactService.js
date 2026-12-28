import { siteConfig } from '../config/siteConfig';

/**
 * Contact & Booking Enquiry Service
 * ---------------------------------------------------------------------------
 * Ready for Spring Boot REST API or any serverless endpoint configured via:
 *   VITE_API_BASE_URL=https://api.yourdomain.com
 *   VITE_CONTACT_ENDPOINT=/api/enquiries
 *
 * When no backend endpoint is configured, this service explicitly returns
 * `{ ok: false, status: 'unconfigured' }` so the UI NEVER falsely reports
 * that an enquiry was sent.
 */

export function getContactEndpoint() {
  const base = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/$/, '');
  const endpoint = (import.meta.env.VITE_CONTACT_ENDPOINT || '').trim();
  if (!base && !endpoint) return '';
  if (/^https?:\/\//i.test(endpoint)) return endpoint;
  if (!base) return '';
  return `${base}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
}

export async function submitBookingEnquiry(payload) {
  const endpoint = getContactEndpoint();

  if (!endpoint) {
    return {
      ok: false,
      status: 'unconfigured',
      message:
        'Online booking submission is not yet connected to a backend server. Please reach out directly via WhatsApp or email to confirm your date.',
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        submittedAt: new Date().toISOString(),
        source: window.location.href,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      return {
        ok: false,
        status: 'error',
        message: errorText || `Unable to submit your enquiry (HTTP ${response.status}). Please try again or contact us directly.`,
      };
    }

    const data = await response.json().catch(() => ({}));
    return {
      ok: true,
      status: 'success',
      data,
    };
  } catch {
    return {
      ok: false,
      status: 'network_error',
      message:
        'Could not reach the booking server. Please check your connection or contact us directly via WhatsApp or email.',
    };
  }
}

export function formatEnquirySummaryMessage(form = {}) {
  const fullName = String(form.fullName ?? '').trim();
  const phone = String(form.phone ?? '').trim();
  const email = String(form.email ?? '').trim();
  const service = String(form.service ?? '').trim();
  const eventDate = String(form.eventDate ?? '').trim();
  const eventLocation = String(form.eventLocation ?? '').trim();
  const budget = String(form.budget ?? '').trim() || 'Not specified';
  const requirements = String(form.message ?? '').trim() || 'No additional requirements';

  return [
    'NEW BOOKING ENQUIRY',
    '━━━━━━━━━━━━━━━━━━━━',
    '',
    'Hello! I would like to enquire about your photography services.',
    '',
    'CUSTOMER DETAILS',
    '',
    `Full Name: ${fullName}`,
    '',
    `Mobile Number: ${phone}`,
    '',
    `Email Address: ${email}`,
    '',
    'PHOTOGRAPHY DETAILS',
    '',
    `Photography Service: ${service}`,
    '',
    `Event Date: ${eventDate}`,
    '',
    `Event Location: ${eventLocation}`,
    '',
    'BUDGET DETAILS',
    '',
    `Approximate Budget: ${budget}`,
    '',
    'ADDITIONAL REQUIREMENTS',
    '',
    requirements,
    '',
    '━━━━━━━━━━━━━━━━━━━━',
    '',
    'I am interested in discussing the availability and packages for this photography service.',
    '',
    'Please contact me to discuss further details.',
    '',
    'Thank you!',
  ].join('\n');
}
