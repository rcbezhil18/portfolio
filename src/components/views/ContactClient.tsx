"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Copy, Mail, MessageSquare, Send, Sparkles } from "lucide-react";
import { saveEnquiry } from "@/lib/supabase";
import { polishContactNotes } from "@/lib/ai-client";
import { captureUtmFromUrl, getStoredUtm } from "@/lib/utm";
import { ContactPayloadSchema } from "@/lib/validation";
import { useToast } from "@/components/ui/ToastProvider";
import Btn from "@/components/motion/Btn";
import Faq from "@/components/views/Faq";
import PageHead from "@/components/motion/PageHead";
import { Reveal } from "@/components/motion/Reveal";

type FieldErrors = Partial<
  Record<"name" | "email" | "subject" | "phone" | "message" | "captcha" | "dpdpConsent", string>
>;

function Field({
  id,
  label,
  error,
  filled,
  children,
  className = "",
}: {
  id: string;
  label: string;
  error?: string;
  filled: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className={`field ${filled ? "filled" : ""} ${error ? "bad" : ""}`}>
        <label htmlFor={id}>{label}</label>
        {children}
        <span className="line" aria-hidden="true" />
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="err">
          {error}
        </p>
      )}
    </div>
  );
}

const WAYS = [
  { label: "rcbezhil18@gmail.com", note: "Email", href: "mailto:rcbezhil18@gmail.com", copy: "rcbezhil18@gmail.com", what: "email" },
  { label: "+91 87542 63278", note: "WhatsApp or call", href: "https://wa.me/918754263278", copy: "+918754263278", what: "phone number" },
];

export default function ContactClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [method, setMethod] = useState("email");
  const [dpdpConsent, setDpdpConsent] = useState(false);

  const [num1, setNum1] = useState(4);
  const [num2, setNum2] = useState(5);
  const [userAnswer, setUserAnswer] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const [isPending, setIsPending] = useState(false);
  const [polishingAi, setPolishingAi] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    success: boolean;
    text: string;
    whatsappUrl?: string;
  } | null>(null);
  const { showToast: notifyToast } = useToast();

  const handleCopyText = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      notifyToast(`Copied ${label}: ${value}`, "success");
    } catch {
      notifyToast(`Could not copy ${label}`, "error");
    }
  };

  const handlePolishScope = async () => {
    const sourceText = (message || subject).trim();
    if (sourceText.length < 5) {
      setStatusMsg({
        success: false,
        text: "Type a brief idea in Message or Subject first, then press Tidy my message.",
      });
      return;
    }
    setPolishingAi(true);
    try {
      const res = await polishContactNotes(sourceText);
      if (!subject.trim()) setSubject(res.suggestedSubject);
      setMessage(res.polishedMessage);
    } catch (err) {
      setStatusMsg({
        success: false,
        text: err instanceof Error ? err.message : "Could not tidy your message right now.",
      });
    } finally {
      setPolishingAi(false);
    }
  };

  const regenerateCaptcha = () => {
    setNum1(Math.floor(Math.random() * 9) + 1);
    setNum2(Math.floor(Math.random() * 9) + 1);
    setUserAnswer("");
  };

  useEffect(() => {
    captureUtmFromUrl();
    const id = window.setTimeout(() => {
      setNum1(Math.floor(Math.random() * 9) + 1);
      setNum2(Math.floor(Math.random() * 9) + 1);
      setUserAnswer("");
      const intent = new URLSearchParams(window.location.search).get("intent");
      if (intent === "hire") {
        setSubject((prev) => prev || "Hiring / Internship Inquiry");
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatusMsg(null);
    const nextErrors: FieldErrors = {};

    const utm = getStoredUtm();
    const parsed = ContactPayloadSchema.safeParse({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      phone: phone.trim(),
      message: message.trim(),
      method: method === "whatsapp" || method === "phone" ? method : "email",
      dpdpConsent,
      ...utm,
    });

    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "");
        if (
          key === "name" ||
          key === "email" ||
          key === "subject" ||
          key === "phone" ||
          key === "message" ||
          key === "dpdpConsent"
        ) {
          if (!nextErrors[key]) nextErrors[key] = issue.message;
        }
      }
    }

    if (parseInt(userAnswer, 10) !== num1 + num2) {
      nextErrors.captcha = "That sum is not right. Please try again.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setStatusMsg({
        success: false,
        text: Object.values(nextErrors)[0] || "Please fix the highlighted fields.",
      });
      requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }

    setFieldErrors({});
    setIsPending(true);

    try {
      const res = await saveEnquiry({
        name,
        email,
        subject,
        phone,
        message,
        method,
        dpdpConsent: true,
        ...utm,
      });
      if (!res.ok) {
        setStatusMsg({ success: false, text: res.message });
        return;
      }

      setStatusMsg({
        success: true,
        text: res.message,
        whatsappUrl: res.whatsappUrl,
      });
      setName("");
      setEmail("");
      setSubject("");
      setPhone("");
      setMessage("");
      setDpdpConsent(false);
      regenerateCaptcha();
    } finally {
      setIsPending(false);
    }
  };

  return (
    <>
      <PageHead
        title="Contact"
        lede="Have a role, an internship or a website in mind? Write to me here, or reach me by email or WhatsApp."
      />

      <div className="wrap contact">
        <div className="contact-ways">
          {WAYS.map((w, i) => (
            <Reveal key={w.href} delay={i * 80} className="way">
              <p className="small">{w.note}</p>
              <p>
                <a
                  href={w.href}
                  className="tl display d4"
                  {...(w.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {w.label}
                </a>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => void handleCopyText(w.copy, w.what)}
                  aria-label={`Copy ${w.what}`}
                  title={`Copy ${w.what}`}
                >
                  <Copy aria-hidden="true" />
                </button>
              </p>
            </Reveal>
          ))}
          <Reveal delay={160} className="way">
            <p className="small">Open to remote work and relocation</p>
            <p className="display d4">Sivakasi, Tamil Nadu, India</p>
          </Reveal>
        </div>

        <form onSubmit={handleSubmit} noValidate className="contact-form">
          <div className="pair">
            <Field id="name" label="Name *" error={fieldErrors.name} filled={Boolean(name)}>
              <input
                type="text"
                id="name"
                name="name"
                required
                autoComplete="name"
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? "name-error" : undefined}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: undefined }));
                }}
                placeholder="Your full name"
              />
            </Field>
            <Field id="email" label="Email Address *" error={fieldErrors.email} filled={Boolean(email)}>
              <input
                type="email"
                id="email"
                name="email"
                required
                autoComplete="email"
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? "email-error" : undefined}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: undefined }));
                }}
                placeholder="you@company.com"
              />
            </Field>
          </div>
          <div className="pair">
            <Field id="subject" label="Subject *" error={fieldErrors.subject} filled={Boolean(subject)}>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                aria-invalid={Boolean(fieldErrors.subject)}
                aria-describedby={fieldErrors.subject ? "subject-error" : undefined}
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (fieldErrors.subject) setFieldErrors((p) => ({ ...p, subject: undefined }));
                }}
                placeholder="A role, an internship, a website..."
              />
            </Field>
            <Field id="phone" label="Phone (optional)" error={fieldErrors.phone} filled={Boolean(phone)}>
              <input
                type="tel"
                id="phone"
                name="phone"
                autoComplete="tel"
                aria-invalid={Boolean(fieldErrors.phone)}
                aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (fieldErrors.phone) setFieldErrors((p) => ({ ...p, phone: undefined }));
                }}
                placeholder="+91 98765 43210"
              />
            </Field>
          </div>

          <Field id="message" label="Message *" error={fieldErrors.message} filled={Boolean(message)}>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              aria-invalid={Boolean(fieldErrors.message)}
              aria-describedby={fieldErrors.message ? "message-error" : undefined}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (fieldErrors.message) setFieldErrors((p) => ({ ...p, message: undefined }));
              }}
              placeholder="What do you need, and by when?"
            />
          </Field>
          <div>
            <button
              type="button"
              onClick={handlePolishScope}
              disabled={polishingAi}
              aria-busy={polishingAi}
              className="tl tl-on disabled:opacity-50"
            >
              <Sparkles aria-hidden="true" />
              {polishingAi ? "Tidying your message..." : "Tidy my message with AI"}
            </button>
          </div>

          <fieldset>
            <legend className="field-label">How should I reply?</legend>
            <div className="picks">
              {[
                ["email", "Email"],
                ["whatsapp", "WhatsApp"],
                ["phone", "Phone"],
              ].map(([value, label]) => (
                <label key={value} className="pick">
                  <input
                    type="radio"
                    name="method"
                    value={value}
                    checked={method === value}
                    onChange={() => setMethod(value)}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label className="agree">
              <input
                type="checkbox"
                id="dpdp-consent"
                name="dpdpConsent"
                checked={dpdpConsent}
                aria-invalid={Boolean(fieldErrors.dpdpConsent)}
                aria-describedby={fieldErrors.dpdpConsent ? "dpdp-error" : undefined}
                onChange={(e) => {
                  setDpdpConsent(e.target.checked);
                  if (fieldErrors.dpdpConsent) setFieldErrors((p) => ({ ...p, dpdpConsent: undefined }));
                }}
              />
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} />
              </svg>
              <span>
                I agree that Ezhilarasan M may use my contact details only to reply to this message, as explained in
                the{" "}
                <Link href="/privacy" className="tl tl-on">
                  Privacy Policy (India DPDP Act)
                </Link>{" "}
                and{" "}
                <Link href="/terms" className="tl tl-on">
                  Terms &amp; Conditions
                </Link>
                .
              </span>
            </label>
            {fieldErrors.dpdpConsent && (
              <p id="dpdp-error" role="alert" className="err">
                {fieldErrors.dpdpConsent}
              </p>
            )}
          </div>

          <div className="send-row">
            <div>
              <div className="flex items-center gap-3">
                <label htmlFor="human-check">
                  Verify you are human: {num1} + {num2} = ?
                </label>
                <input
                  id="human-check"
                  type="text"
                  inputMode="numeric"
                  required
                  aria-invalid={Boolean(fieldErrors.captcha)}
                  aria-describedby={fieldErrors.captcha ? "captcha-error" : undefined}
                  placeholder="Ans"
                  value={userAnswer}
                  onChange={(e) => {
                    setUserAnswer(e.target.value);
                    if (fieldErrors.captcha) setFieldErrors((p) => ({ ...p, captcha: undefined }));
                  }}
                  className="sum"
                />
              </div>
              {fieldErrors.captcha && (
                <p id="captcha-error" role="alert" className="err">
                  {fieldErrors.captcha}
                </p>
              )}
            </div>
            <Btn
              type="submit"
              tone="brass"
              disabled={isPending}
              aria-busy={isPending}
              label={isPending ? "Sending..." : "Send Message"}
              icon={<Send className="go" aria-hidden="true" />}
            />
          </div>

          {statusMsg && !statusMsg.success && (
            <p role="alert" className="err">
              {statusMsg.text}
            </p>
          )}
          {statusMsg?.success && (
            <div className="sent" role="status">
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <circle cx="32" cy="32" r="29" pathLength={1} />
                <path d="M20 33.5l8.5 8.5L45 24.5" pathLength={1} />
              </svg>
              <div className="grid gap-4">
                <p className="display d4">{statusMsg.text}</p>
                {statusMsg.whatsappUrl && (
                  <div className="flex flex-wrap gap-3">
                    <Btn
                      small
                      href={statusMsg.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      label="Also send on WhatsApp"
                      icon={<MessageSquare aria-hidden="true" />}
                    />
                    <Btn
                      small
                      href={`mailto:rcbezhil18@gmail.com?subject=${encodeURIComponent("[ezhil.tech] Portfolio Enquiry")}`}
                      label="Email instead"
                      icon={<Mail aria-hidden="true" />}
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </form>
      </div>
      <Faq />
    </>
  );
}
