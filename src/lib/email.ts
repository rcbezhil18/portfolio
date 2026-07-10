import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY || "";
export const isResendConfigured = !!resendApiKey;

const resend = isResendConfigured ? new Resend(resendApiKey) : null;

export interface EmailParams {
  name: string;
  email: string;
  subject: string;
  phone: string;
  message: string;
  method: string;
}

export async function sendContactEmail(params: EmailParams): Promise<boolean> {
  const htmlContent = `
    <h2>New Portfolio Enquiry from ${params.name}</h2>
    <p><strong>Email:</strong> ${params.email}</p>
    <p><strong>Phone:</strong> ${params.phone || "Not provided"}</p>
    <p><strong>Subject:</strong> ${params.subject}</p>
    <p><strong>Preferred Contact Method:</strong> ${params.method}</p>
    <br/>
    <p><strong>Message:</strong></p>
    <p style="white-space: pre-wrap; background-color: #f3f4f6; padding: 12px; border-radius: 4px;">${params.message}</p>
  `;

  if (isResendConfigured && resend) {
    try {
      const response = await resend.emails.send({
        from: "Portfolio <onboarding@resend.dev>",
        to: "mu8754263278@gmail.com", // Fallback owner email, or get from env
        subject: `Enquiry: ${params.subject}`,
        html: htmlContent
      });
      return !response.error;
    } catch (e) {
      console.error("Resend sending error:", e);
      return false;
    }
  }

  // Fallback demo mode simulation
  console.log("=== [DEMO MODE] EMAIL SENT ===");
  console.log(`To: mu8754263278@gmail.com`);
  console.log(`From: ${params.name} <${params.email}>`);
  console.log(`Subject: ${params.subject}`);
  console.log(`Body: ${params.message}`);
  console.log("===============================");
  return true;
}
