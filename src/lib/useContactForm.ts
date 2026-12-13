"use client";

import { useState } from "react";
import { submitPublicEnquiry } from "@/lib/firestore-service";

export const CONTACT_FAQS = [
  {
    q: "Are you currently open for Software Engineering internships or full-time roles?",
    a: "Yes. I am a 3rd-year B.E. CSE student (2024 to 2028 cohort) open for SWE, Full Stack, Flutter, and Applied AI internships as well as freelance product deliveries.",
  },
  {
    q: "How quickly do you respond to project or interview enquiries?",
    a: "Submissions write directly to Cloud Firestore and trigger Web3Forms email routing plus a one-click WhatsApp handoff. Typical turnaround is within a few hours.",
  },
  {
    q: "How is my contact data stored under India DPDP Act 2023?",
    a: "Only the fields you explicitly enter after checking the DPDP consent box are saved for responding to your message. You can request erasure anytime via rcbezhil18@gmail.com.",
  },
  {
    q: "What tech stacks do you ship in production?",
    a: "Next.js, React, TypeScript, Tailwind CSS, Flutter, Node.js, FastAPI, Python, Java, Cloud Firestore, MySQL, and Firebase Hosting.",
  },
];

export function useContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredMethod, setPreferredMethod] = useState<"email" | "whatsapp" | "phone">("email");
  const [message, setMessage] = useState("");
  const [dpdpConsent, setDpdpConsent] = useState(false);
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    message: string;
    whatsappUrl?: string;
    enquiryId?: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessData(null);
    setSubmitting(true);

    let utmSource = "";
    let utmMedium = "";
    let utmCampaign = "";
    try {
      const sp = new URLSearchParams(window.location.search);
      utmSource = sp.get("utm_source") || "";
      utmMedium = sp.get("utm_medium") || "";
      utmCampaign = sp.get("utm_campaign") || "";
    } catch {
      // Ignore query parse failures
    }

    try {
      const res = await submitPublicEnquiry({
        name,
        email,
        subject,
        phone,
        preferredMethod,
        message,
        dpdpConsent,
        website,
        utmSource,
        utmMedium,
        utmCampaign,
      });

      if (!res.ok) {
        setErrorMsg(res.message);
        return;
      }

      setSuccessData({
        message: res.message,
        whatsappUrl: res.whatsappUrl,
        enquiryId: res.enquiryId,
      });
      setName("");
      setEmail("");
      setSubject("");
      setPhone("");
      setMessage("");
      setDpdpConsent(false);
    } finally {
      setSubmitting(false);
    }
  };

  return {
    name,
    setName,
    email,
    setEmail,
    subject,
    setSubject,
    phone,
    setPhone,
    preferredMethod,
    setPreferredMethod,
    message,
    setMessage,
    dpdpConsent,
    setDpdpConsent,
    website,
    setWebsite,
    submitting,
    errorMsg,
    successData,
    handleSubmit,
  };
}
