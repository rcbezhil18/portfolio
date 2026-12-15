import React from "react";
import fs from "node:fs";
import path from "node:path";
import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";

const mockEnableConsentAnalytics = vi.fn().mockResolvedValue(null);
const mockSaveEnquiry = vi.fn().mockResolvedValue({
  ok: true,
  message: "Inquiry saved successfully! I will get back to you shortly.",
});

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...rest
  }: {
    href: string;
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

vi.mock("canvas-confetti", () => ({
  default: vi.fn(),
}));

vi.mock("@/lib/firebase", () => ({
  isFirebaseConfigured: false,
  getFirebaseClientApp: vi.fn(() => null),
  getFirebaseClientAuth: vi.fn(() => null),
  getFirebaseClientDb: vi.fn(() => null),
  enableConsentAnalytics: (...args: unknown[]) => mockEnableConsentAnalytics(...args),
}));

vi.mock("@/lib/supabase", () => ({
  saveEnquiry: (...args: unknown[]) => mockSaveEnquiry(...args),
}));

import HomeClient from "@/components/views/HomeClient";
import { HOME_FAQS } from "@/lib/seo";
import ContactClient from "@/components/views/ContactClient";
import CookieBanner from "@/components/ui/CookieBanner";
import ConfirmModal from "@/components/ui/ConfirmModal";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { captureUtmFromUrl, getStoredUtm } from "@/lib/utm";

function createMemoryStorage(): Storage {
  let store: Record<string, string> = {};
  return {
    get length() {
      return Object.keys(store).length;
    },
    clear() {
      store = {};
    },
    getItem(key: string) {
      return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null;
    },
    key(index: number) {
      return Object.keys(store)[index] ?? null;
    },
    removeItem(key: string) {
      delete store[key];
    },
    setItem(key: string, value: string) {
      store[key] = String(value);
    },
  };
}

beforeEach(() => {
  Object.defineProperty(window, "localStorage", {
    value: createMemoryStorage(),
    configurable: true,
    writable: true,
  });
  Object.defineProperty(window, "sessionStorage", {
    value: createMemoryStorage(),
    configurable: true,
    writable: true,
  });
  Object.defineProperty(globalThis, "localStorage", {
    value: window.localStorage,
    configurable: true,
    writable: true,
  });
  Object.defineProperty(globalThis, "sessionStorage", {
    value: window.sessionStorage,
    configurable: true,
    writable: true,
  });
  mockEnableConsentAnalytics.mockClear();
  mockSaveEnquiry.mockClear();
});

afterEach(() => {
  cleanup();
});

describe("SEO, India DPDP Compliance, and UX Interactions", () => {
  it("toggles HOME_FAQS accordion items with accurate aria-expanded state", () => {
    render(<HomeClient />);

    const firstQuestion = screen.getByRole("button", { name: HOME_FAQS[0].question });
    const secondQuestion = screen.getByRole("button", { name: HOME_FAQS[1].question });

    expect(firstQuestion.getAttribute("aria-expanded")).toBe("true");
    expect(secondQuestion.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(secondQuestion);
    expect(secondQuestion.getAttribute("aria-expanded")).toBe("true");
    expect(firstQuestion.getAttribute("aria-expanded")).toBe("false");
    expect(screen.getByText(HOME_FAQS[1].answer)).toBeDefined();

    fireEvent.click(secondQuestion);
    expect(secondQuestion.getAttribute("aria-expanded")).toBe("false");
  });

  it("blocks ContactClient submission without DPDP consent and shows field error", async () => {
    render(
      <ToastProvider>
        <ContactClient />
      </ToastProvider>
    );

    fireEvent.change(screen.getByPlaceholderText("Your full name"), {
      target: { value: "Karthik Raja" },
    });
    fireEvent.change(screen.getByPlaceholderText("you@company.com"), {
      target: { value: "karthik@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Project Collaboration, Internship..."), {
      target: { value: "Backend Engineering Role" },
    });
    fireEvent.change(
      screen.getByPlaceholderText("Write your details, scope of work, timeline..."),
      {
        target: { value: "Interested in discussing your distributed systems experience." },
      }
    );

    const captchaLabel = screen.getByText(/Verify you are human:/i).textContent || "4 + 5 = ?";
    const match = captchaLabel.match(/(\d+)\s*\+\s*(\d+)/);
    const sum = match ? Number(match[1]) + Number(match[2]) : 9;
    fireEvent.change(screen.getByPlaceholderText("Ans"), {
      target: { value: String(sum) },
    });

    const form = screen.getByRole("button", { name: /Send Message/i }).closest("form");
    expect(form).not.toBeNull();
    fireEvent.submit(form!);

    expect(mockSaveEnquiry).not.toHaveBeenCalled();
    const alerts = await screen.findAllByText(
      /Please confirm Privacy Policy & India DPDP Act consent before submitting/i
    );
    expect(alerts.length).toBeGreaterThan(0);
  });

  it("submits ContactClient when DPDP consent is checked and attaches sanitized UTM params", async () => {
    window.history.replaceState(
      {},
      "",
      "/contact?utm_source=google_search&utm_medium=organic<script>&utm_campaign=ezhil_seo"
    );

    render(
      <ToastProvider>
        <ContactClient />
      </ToastProvider>
    );

    fireEvent.change(screen.getByPlaceholderText("Your full name"), {
      target: { value: "Ananya Devi" },
    });
    fireEvent.change(screen.getByPlaceholderText("you@company.com"), {
      target: { value: "ananya@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Project Collaboration, Internship..."), {
      target: { value: "Full-Stack Freelance Build" },
    });
    fireEvent.change(
      screen.getByPlaceholderText("Write your details, scope of work, timeline..."),
      {
        target: { value: "Need a Next.js + Firebase production web application built." },
      }
    );

    const consentCheckbox = screen.getByRole("checkbox");
    fireEvent.click(consentCheckbox);

    const captchaLabel = screen.getByText(/Verify you are human:/i).textContent || "4 + 5 = ?";
    const match = captchaLabel.match(/(\d+)\s*\+\s*(\d+)/);
    const sum = match ? Number(match[1]) + Number(match[2]) : 9;
    fireEvent.change(screen.getByPlaceholderText("Ans"), {
      target: { value: String(sum) },
    });

    const form = screen.getByRole("button", { name: /Send Message/i }).closest("form");
    fireEvent.submit(form!);

    await waitFor(() => {
      expect(mockSaveEnquiry).toHaveBeenCalledTimes(1);
    });

    expect(mockSaveEnquiry.mock.calls[0][0]).toMatchObject({
      name: "Ananya Devi",
      email: "ananya@example.com",
      dpdpConsent: true,
      utmSource: "google_search",
      utmCampaign: "ezhil_seo",
    });
    expect(String(mockSaveEnquiry.mock.calls[0][0].utmMedium)).not.toContain("<script>");
  });

  it("gates optional analytics strictly behind CookieBanner affirmative acceptance", async () => {
    render(<CookieBanner />);

    expect(mockEnableConsentAnalytics).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: /Essential Only/i }));
    expect(window.localStorage.getItem("ezhil-cookie-consent")).toBe("rejected");
    expect(mockEnableConsentAnalytics).not.toHaveBeenCalled();

    window.localStorage.clear();
    cleanup();
    render(<CookieBanner />);

    fireEvent.click(screen.getByRole("button", { name: /Accept Analytics/i }));
    await waitFor(() => {
      expect(mockEnableConsentAnalytics).toHaveBeenCalledTimes(1);
    });
    expect(window.localStorage.getItem("ezhil-cookie-consent")).toBe("accepted");
  });

  it("sanitizes and stores UTM attribution parameters in sessionStorage", () => {
    window.history.replaceState(
      {},
      "",
      "/?utm_source=linkedin<svg>&utm_medium=profile_card&utm_campaign=2026_hiring"
    );

    const captured = captureUtmFromUrl();
    expect(captured.utmSource).not.toContain("<");
    expect(captured.utmMedium).toBe("profile_card");
    expect(getStoredUtm().utmCampaign).toBe("2026_hiring");
  });

  it("supports Escape key cancellation and confirmation callback in ConfirmModal", () => {
    const onConfirm = vi.fn();
    const onCancel = vi.fn();

    render(
      <ConfirmModal
        isOpen
        title="Delete Enquiry"
        description="Permanent deletion."
        confirmLabel="Delete"
        onConfirm={onConfirm}
        onCancel={onCancel}
      />
    );

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onCancel).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it("ships crisp multi-resolution brand icons >= 48px without 16x16 ICO blur", () => {
    const publicDir = path.join(process.cwd(), "public");

    const readPngDimensions = (filePath: string) => {
      const buf = fs.readFileSync(filePath);
      expect(buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))).toBe(true);
      return {
        width: buf.readUInt32BE(16),
        height: buf.readUInt32BE(20),
      };
    };

    const expectedPngs: Array<[string, number]> = [
      ["icon-48.png", 48],
      ["icon-96.png", 96],
      ["icon-144.png", 144],
      ["icon-192.png", 192],
      ["icon-512.png", 512],
      ["logo-ezhil.png", 512],
      ["avatar-ring.png", 256],
      ["apple-touch-icon.png", 180],
    ];

    for (const [name, size] of expectedPngs) {
      const dims = readPngDimensions(path.join(publicDir, name));
      expect(dims).toEqual({ width: size, height: size });
    }

    const icoBuf = fs.readFileSync(path.join(publicDir, "favicon.ico"));
    const icoType = icoBuf.readUInt16LE(2);
    const frameCount = icoBuf.readUInt16LE(4);
    expect(icoType).toBe(1);
    expect(frameCount).toBe(4);

    const frameSizes: number[] = [];
    for (let i = 0; i < frameCount; i++) {
      const entryOffset = 6 + i * 16;
      const w = icoBuf.readUInt8(entryOffset) || 256;
      const h = icoBuf.readUInt8(entryOffset + 1) || 256;
      expect(w).toBe(h);
      frameSizes.push(w);
    }
    expect(frameSizes).toEqual([48, 96, 144, 256]);
    expect(frameSizes).not.toContain(16);

    const manifest = JSON.parse(fs.readFileSync(path.join(publicDir, "manifest.json"), "utf-8")) as {
      icons: Array<{ src: string }>;
    };
    for (const icon of manifest.icons) {
      expect(fs.existsSync(path.join(publicDir, icon.src.replace(/^\//, "")))).toBe(true);
    }
  });

  it("formats ProfilePage and BlogPosting JSON-LD dates as strict ISO 8601 DateTime with timezone", () => {
    const isoDateTimeWithTz = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/;
    const layoutSrc = fs.readFileSync(path.join(process.cwd(), "src", "app", "layout.tsx"), "utf-8");
    const blogSrc = fs.readFileSync(
      path.join(process.cwd(), "src", "app", "blog", "[slug]", "page.tsx"),
      "utf-8"
    );

    const matches = [
      ...layoutSrc.matchAll(/date(?:Created|Modified|Published):\s*"([^"]+)"/g),
      ...blogSrc.matchAll(/date(?:Created|Modified|Published):\s*"([^"]+)"/g),
    ];

    expect(matches.length).toBeGreaterThanOrEqual(4);
    for (const match of matches) {
      expect(match[1]).toMatch(isoDateTimeWithTz);
    }
  });
});
