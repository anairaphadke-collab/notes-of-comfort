import { Router, type IRouter } from "express";
import { Resend } from "resend";
import { SubmitFormBody, SubmitFormResponse } from "@workspace/api-zod";

const router: IRouter = Router();

const RECIPIENT_EMAIL = "notesofcomfort1@gmail.com";

const FORM_TYPE_LABELS: Record<string, string> = {
  volunteer: "Volunteer With Us",
  "book-performance": "Book a Free Performance",
  contact: "Contact Form",
};

router.post("/forms/submit", async (req, res): Promise<void> => {
  const parsed = SubmitFormBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid form submission");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { formType, name, email, phone, message } = parsed.data;
  const apiKey = process.env["RESEND_API_KEY"];

  if (!apiKey) {
    req.log.error("RESEND_API_KEY is not configured");
    res.status(500).json({ error: "Email delivery is not configured" });
    return;
  }

  const resend = new Resend(apiKey);
  const subject = `New ${FORM_TYPE_LABELS[formType] ?? formType} submission from ${name}`;
  const lines = [
    `Form: ${FORM_TYPE_LABELS[formType] ?? formType}`,
    `Name: ${name}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : null,
    message ? `Message:\n${message}` : null,
  ].filter((line): line is string => Boolean(line));

  const { error } = await resend.emails.send({
    from: "Notes of Comfort <onboarding@resend.dev>",
    to: RECIPIENT_EMAIL,
    replyTo: email,
    subject,
    text: lines.join("\n\n"),
  });

  if (error) {
    req.log.error({ error }, "Failed to send form submission email");
    res.status(500).json({ error: "Failed to send email" });
    return;
  }

  res.json(SubmitFormResponse.parse({ success: true }));
});

export default router;
