import "@testing-library/jest-dom/vitest";

// Unit tests never reach the real services, even where CI has their keys (GitHub variables): with these empty,
// src/lib/forms.ts and src/lib/newsletter.ts use their local stand-ins instead of emailing Alessia for real.
process.env.NEXT_PUBLIC_WEB3FORMS_KEY = "";
process.env.NEXT_PUBLIC_NEWSLETTER_URL = "";
