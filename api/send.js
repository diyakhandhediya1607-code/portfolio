
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      message: "Method not allowed",
    });
  }

  try {
    const { name, email, subject, message, website } =
      req.body || {};

    // Honeypot spam protection
    if (website) {
      return res.status(200).json({ success: true });
    }

    if (!name?.trim() || !email?.trim() ||
        !subject?.trim() || !message?.trim()) {
      return res.status(400).json({
        message: "Please fill in all fields.",
      });
    }

    if (
      name.length > 100 ||
      email.length > 254 ||
      subject.length > 150 ||
      message.length > 5000
    ) {
      return res.status(400).json({
        message: "One or more fields exceed the allowed length.",
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      return res.status(400).json({
        message: "Please enter a valid email address.",
      });
    }

    const { data, error } = await resend.emails.send({
      from: "Diya's Portfolio <onboarding@resend.dev>",
      to: ["diyakhandhediya1607@gmail.com"],
      replyTo: email.trim(),
      subject: `Portfolio Enquiry: ${subject.trim()}`,
      text: `
Name: ${name.trim()}
Email: ${email.trim()}
Subject: ${subject.trim()}

Message:
${message.trim()}
      `,
    });

    if (error) {
      console.error("Resend error:", error);

      return res.status(500).json({
        message: "Unable to send your message. Please try again.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Your message has been sent successfully!",
    });

  } catch (error) {
    console.error("Contact API error:", error);

    return res.status(500).json({
      message: "Something went wrong. Please try again.",
    });
  }
}
