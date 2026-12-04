# Mount IQ International Pre-School — Enquiry Backend Setup

The Admission Enquiry (`/admissions`) and Contact Enquiry (`/contact`) forms validate all inputs on both the client (`react-hook-form` + `zod`) and server (`/api/enquiries`).

By design, `/api/enquiries` **never fakes a successful submission**: if no delivery provider is configured, it returns HTTP `503` (`BACKEND_NOT_CONFIGURED`) and offers parents a direct 1-tap WhatsApp fallback pre-filled with their validated enquiry details.

## Configuration Options

Copy `.env.example` to `.env.local` and configure **one** of the options below:

### Option 1: Webhook Integration (Formspree, Make, Zapier, n8n, Google Apps Script)

```env
ENQUIRY_WEBHOOK_URL=https://your-webhook-endpoint.example/hook
# Optional Bearer token sent in Authorization header:
ENQUIRY_WEBHOOK_SECRET=your-secret-token
```

The route sends a JSON `POST` payload containing the validated fields plus `submittedAt` and `school`.

### Option 2: Email Delivery via Resend

```env
RESEND_API_KEY=re_xxxxxxxxxxxxx
ENQUIRY_FROM_EMAIL=Mount IQ Website <onboarding@resend.dev>
ENQUIRY_TO_EMAIL=admissions@yourdomain.com
```

### Optional: Public Email Button on Contact Page

If the school adds an official public email address later, set:

```env
NEXT_PUBLIC_SCHOOL_EMAIL=admissions@yourdomain.com
```

Restart the Next.js server after updating `.env.local`.
