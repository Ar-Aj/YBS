export const CONTACT_RECIPIENT = 'kent@yachtbroker.services';

type Inquiry = {
  name: string;
  email: string;
  countryCode: string;
  phone: string;
};

export async function sendContactInquiry(data: Inquiry) {
  const name = data.name.trim();
  const email = data.email.trim();
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('A name and valid email address are required.');
  }
  if (!data.countryCode.trim() || !data.phone.trim()) {
    throw new Error('A country code and phone number are required.');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({ name, email, countryCode: data.countryCode.trim(), phone: data.phone.trim() }),
    });
    const result = await response.json();
    if (!response.ok || result?.success !== true) {
      throw new Error('Contact request was not accepted.');
    }
  } finally {
    clearTimeout(timeout);
  }
}
