export const isTwilioConfigured = !!(
  process.env.TWILIO_ACCOUNT_SID &&
  process.env.TWILIO_AUTH_TOKEN &&
  process.env.TWILIO_WHATSAPP_NUMBER &&
  process.env.OWNER_PHONE_NUMBER
);

export async function sendWhatsAppNotification(params: {
  name: string;
  subject: string;
  message: string;
}): Promise<boolean> {
  const text = `*New Portfolio Enquiry!* \n\n*From:* ${params.name}\n*Subject:* ${params.subject}\n*Message:* ${params.message.slice(0, 150)}...`;

  if (isTwilioConfigured) {
    try {
      const accountSid = process.env.TWILIO_ACCOUNT_SID;
      const authToken = process.env.TWILIO_AUTH_TOKEN;
      const from = process.env.TWILIO_WHATSAPP_NUMBER;
      const to = `whatsapp:${process.env.OWNER_PHONE_NUMBER}`;

      // Call Twilio REST API via standard fetch (so we don't need to load the heavy twilio SDK)
      const credentials = Buffer.from(`${accountSid}:${authToken}`).toString("base64");
      const response = await fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Basic ${credentials}`
          },
          body: new URLSearchParams({
            From: from!,
            To: to,
            Body: text
          })
        }
      );

      await response.json();
      return response.ok;
    } catch (e) {
      console.error("Twilio WhatsApp sending error:", e);
      return false;
    }
  }

  // Fallback demo mode simulation
  console.log("=== [DEMO MODE] WHATSAPP SENT ===");
  console.log(`To Owner Phone via Twilio WhatsApp`);
  console.log(`Notification Text:\n${text}`);
  console.log("==================================");
  return true;
}
