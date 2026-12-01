import { parseBody, setCorsHeaders } from './_lib/projectsStore.js';

export default async function handler(req, res) {
  setCorsHeaders(res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: `Method ${req.method} not allowed.`,
    });
  }

  try {
    const { name, email, subject, message, honeypot } = parseBody(req);

    // Anti-spam honeypot check
    if (honeypot) {
      return res.status(200).json({
        success: true,
        message: 'Message received successfully!',
      });
    }

    if (!name || String(name).trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Please provide your name (at least 2 characters).',
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(String(email).trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    if (!message || String(message).trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Message must be at least 10 characters long.',
      });
    }

    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim();
    const cleanSubject = subject ? String(subject).trim() : 'Portfolio Inquiry';
    const cleanMessage = String(message).trim();
    const recipient = process.env.EMAIL_TO || 'sarifhussaini772@gmail.com';

    // Optional Resend email delivery if RESEND_API_KEY is configured in Vercel
    if (process.env.RESEND_API_KEY) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || 'Portfolio Contact <onboarding@resend.dev>',
          to: [recipient],
          reply_to: cleanEmail,
          subject: `[Portfolio Inquiry] ${cleanSubject} - from ${cleanName}`,
          text: `Name: ${cleanName}\nEmail: ${cleanEmail}\nSubject: ${cleanSubject}\n\nMessage:\n${cleanMessage}`,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error('Resend API error:', errText);
      }
    }

    console.log(`[Contact Form] From: ${cleanName} <${cleanEmail}> | Subject: ${cleanSubject}`);

    return res.status(200).json({
      success: true,
      message: 'Thank you! Your message has been received successfully.',
    });
  } catch (error) {
    console.error('Contact endpoint error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to submit message. Please email directly at sarifhussaini772@gmail.com.',
    });
  }
}
