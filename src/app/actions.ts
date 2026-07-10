"use server";

import { saveEnquiry } from "@/lib/supabase";
import { sendContactEmail } from "@/lib/email";
import { sendWhatsAppNotification } from "@/lib/whatsapp";

export interface ContactFormState {
  success: boolean;
  message: string;
}

export async function submitContactForm(
  prevState: ContactFormState | null,
  formData: FormData
): Promise<ContactFormState> {
  const name = formData.get("name")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const subject = formData.get("subject")?.toString().trim();
  const phone = formData.get("phone")?.toString().trim() || "";
  const message = formData.get("message")?.toString().trim();
  const method = formData.get("method")?.toString().trim() || "email";

  // Server-side validation
  if (!name || !email || !subject || !message) {
    return {
      success: false,
      message: "Please fill in all required fields (Name, Email, Subject, Message)."
    };
  }

  // Basic email syntax check
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      success: false,
      message: "Invalid email format."
    };
  }

  try {
    // 1. Store in Supabase / Local database fallback
    const dbSaved = await saveEnquiry({
      name,
      email,
      subject,
      phone,
      message,
      method
    });

    if (!dbSaved) {
      console.warn("Failed to write enquiry to database, continuing with notifications.");
    }

    // 2. Dispatch Email alert to Owner (mu8754263278@gmail.com) via Resend
    await sendContactEmail({
      name,
      email,
      subject,
      phone,
      message,
      method
    });

    // 3. Dispatch WhatsApp alert to Owner via Twilio
    await sendWhatsAppNotification({
      name,
      subject,
      message
    });

    return {
      success: true,
      message: "Enquiry submitted successfully! Ezhilarasan will reach out to you shortly."
    };
  } catch (error) {
    console.error("Server Action Submission error:", error);
    return {
      success: false,
      message: "An internal server error occurred. Please try again or email directly."
    };
  }
}
