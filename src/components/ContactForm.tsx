"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import {
  CONTACT_BUDGET_OPTIONS,
  CONTACT_SERVICE_OPTIONS,
  SITE_CONFIG,
} from "@/data/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  service: string;
  budget: string;
  details: string;
}

type FieldErrors = Partial<Record<keyof FormState, string>>;

function isValidPhoneClient(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15 && /^[+\d\s\-()]+$/.test(raw);
}

function buildWhatsAppMessage(data: FormState): string {
  const company = data.companyName.trim() || "Not provided";
  const budget = data.budget.trim() || "Not specified";

  return [
    "Hello Praman Infotech!",
    "",
    "I would like to enquire about your services.",
    "",
    "CUSTOMER DETAILS",
    "",
    `Name: ${data.fullName.trim()}`,
    `Email: ${data.email.trim()}`,
    `Phone: ${data.phone.trim()}`,
    `Company: ${company}`,
    "",
    "PROJECT DETAILS",
    "",
    `Service Required: ${data.service}`,
    `Project Budget: ${budget}`,
    "",
    "Project Description:",
    data.details.trim(),
    "",
    "I look forward to hearing from your team.",
    "",
    "Thank you!",
  ].join("\n");
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "";
  const validService = (CONTACT_SERVICE_OPTIONS as readonly string[]).includes(
    initialService
  )
    ? initialService
    : "";

  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    companyName: "",
    service: validService,
    budget: "",
    details: "",
  });

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  function validateClient(data: FormState): FieldErrors {
    const errs: FieldErrors = {};
    const name = data.fullName.trim();
    const email = data.email.trim();
    const phone = data.phone.trim();
    const company = data.companyName.trim();
    const details = data.details.trim();

    if (name.length < 2) {
      errs.fullName = "Please enter your full name (at least 2 characters).";
    } else if (name.length > 100) {
      errs.fullName = "Full name must be 100 characters or fewer.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
      errs.email = "Please enter a valid email address.";
    }

    if (!phone) {
      errs.phone = "Please enter your phone number.";
    } else if (!isValidPhoneClient(phone) || phone.length > 24) {
      errs.phone = "Please enter a valid phone number (7–15 digits).";
    }

    if (company.length > 120) {
      errs.companyName = "Company name must be 120 characters or fewer.";
    }

    if (!(CONTACT_SERVICE_OPTIONS as readonly string[]).includes(data.service)) {
      errs.service = "Please select a service.";
    }

    if (
      data.budget &&
      !(CONTACT_BUDGET_OPTIONS as readonly string[]).includes(data.budget)
    ) {
      errs.budget = "Please select a valid budget option.";
    }

    if (details.length < 15) {
      errs.details =
        "Please share a bit more about your project (at least 15 characters).";
    } else if (details.length > 3000) {
      errs.details = "Project details must be 3,000 characters or fewer.";
    }

    return errs;
  }

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (preparedUrl) setPreparedUrl(null);
    if (fieldErrors[key]) {
      setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const errors = validateClient(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setPreparedUrl(null);
      return;
    }

    setFieldErrors({});
    const message = buildWhatsAppMessage(form);
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodedMessage}`;

    setPreparedUrl(whatsappUrl);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  const inputBase =
    "peer mt-1.5 block w-full rounded-xl border bg-[#FAFBFD]/70 px-4 py-3 text-[15px] text-[#101A40] placeholder:text-[#94A3B8] shadow-[inset_0_1px_2px_rgba(16,26,64,0.02)] transition-all duration-250 hover:border-[#B9C8E4] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0875EE]/12";

  const focusLine =
    "pointer-events-none absolute bottom-[1px] left-3 right-3 h-[2px] origin-center scale-x-0 rounded-full bg-gradient-to-r from-[#0875EE] via-[#4DA6FF] to-[#0875EE] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] peer-focus:scale-x-100";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-6">
      {/* Full Name & Email */}
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
        <div>
          <label
            htmlFor="fullName"
            className="block text-[13px] font-semibold text-[#101A40]"
          >
            Full Name <span className="text-[#0868E8]">*</span>
          </label>
          <div className="relative">
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              maxLength={100}
              autoComplete="name"
              placeholder="Your full name"
              value={form.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              aria-invalid={Boolean(fieldErrors.fullName)}
              className={`${inputBase} ${
                fieldErrors.fullName
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500/12"
                  : "border-[#DCE3F0] focus:border-[#0875EE]"
              }`}
            />
            {!fieldErrors.fullName && (
              <span aria-hidden="true" className={focusLine} />
            )}
          </div>
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-[13px] text-red-600">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-[13px] font-semibold text-[#101A40]"
          >
            Email Address <span className="text-[#0868E8]">*</span>
          </label>
          <div className="relative">
            <input
              id="email"
              name="email"
              type="email"
              required
              maxLength={160}
              autoComplete="email"
              placeholder="you@company.com"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              aria-invalid={Boolean(fieldErrors.email)}
              className={`${inputBase} ${
                fieldErrors.email
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500/12"
                  : "border-[#DCE3F0] focus:border-[#0875EE]"
              }`}
            />
            {!fieldErrors.email && (
              <span aria-hidden="true" className={focusLine} />
            )}
          </div>
          {fieldErrors.email && (
            <p className="mt-1.5 text-[13px] text-red-600">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      {/* Phone Number & Company Name */}
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
        <div>
          <label
            htmlFor="phone"
            className="block text-[13px] font-semibold text-[#101A40]"
          >
            Phone Number <span className="text-[#0868E8]">*</span>
          </label>
          <div className="relative">
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              maxLength={24}
              autoComplete="tel"
              placeholder="Your phone number"
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              aria-invalid={Boolean(fieldErrors.phone)}
              className={`${inputBase} ${
                fieldErrors.phone
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500/12"
                  : "border-[#DCE3F0] focus:border-[#0875EE]"
              }`}
            />
            {!fieldErrors.phone && (
              <span aria-hidden="true" className={focusLine} />
            )}
          </div>
          {fieldErrors.phone && (
            <p className="mt-1.5 text-[13px] text-red-600">
              {fieldErrors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="companyName"
            className="block text-[13px] font-semibold text-[#101A40]"
          >
            Company Name{" "}
            <span className="font-normal text-[#777777]">(optional)</span>
          </label>
          <div className="relative">
            <input
              id="companyName"
              name="companyName"
              type="text"
              maxLength={120}
              autoComplete="organization"
              placeholder="Your business or organization"
              value={form.companyName}
              onChange={(e) => updateField("companyName", e.target.value)}
              aria-invalid={Boolean(fieldErrors.companyName)}
              className={`${inputBase} ${
                fieldErrors.companyName
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500/12"
                  : "border-[#DCE3F0] focus:border-[#0875EE]"
              }`}
            />
            {!fieldErrors.companyName && (
              <span aria-hidden="true" className={focusLine} />
            )}
          </div>
          {fieldErrors.companyName && (
            <p className="mt-1.5 text-[13px] text-red-600">
              {fieldErrors.companyName}
            </p>
          )}
        </div>
      </div>

      {/* Service Required & Project Budget */}
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
        <div>
          <label
            htmlFor="service"
            className="block text-[13px] font-semibold text-[#101A40]"
          >
            Service Required <span className="text-[#0868E8]">*</span>
          </label>
          <div className="relative">
            <select
              id="service"
              name="service"
              required
              value={form.service}
              onChange={(e) => updateField("service", e.target.value)}
              aria-invalid={Boolean(fieldErrors.service)}
              className={`${inputBase} ${
                fieldErrors.service
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500/12"
                  : "border-[#DCE3F0] focus:border-[#0875EE]"
              }`}
            >
              <option value="">Select a service</option>
              {CONTACT_SERVICE_OPTIONS.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
            {!fieldErrors.service && (
              <span aria-hidden="true" className={focusLine} />
            )}
          </div>
          {fieldErrors.service && (
            <p className="mt-1.5 text-[13px] text-red-600">
              {fieldErrors.service}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="budget"
            className="block text-[13px] font-semibold text-[#101A40]"
          >
            Project Budget{" "}
            <span className="font-normal text-[#777777]">(optional)</span>
          </label>
          <div className="relative">
            <select
              id="budget"
              name="budget"
              value={form.budget}
              onChange={(e) => updateField("budget", e.target.value)}
              aria-invalid={Boolean(fieldErrors.budget)}
              className={`${inputBase} ${
                fieldErrors.budget
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500/12"
                  : "border-[#DCE3F0] focus:border-[#0875EE]"
              }`}
            >
              <option value="">Select budget range</option>
              {CONTACT_BUDGET_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {!fieldErrors.budget && (
              <span aria-hidden="true" className={focusLine} />
            )}
          </div>
          {fieldErrors.budget && (
            <p className="mt-1.5 text-[13px] text-red-600">
              {fieldErrors.budget}
            </p>
          )}
        </div>
      </div>

      {/* Project Details */}
      <div>
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="details"
            className="block text-[13px] font-semibold text-[#101A40]"
          >
            Project Details <span className="text-[#0868E8]">*</span>
          </label>
          <span className="text-[12px] text-[#777777]">
            {form.details.length}/3000
          </span>
        </div>
        <div className="relative">
          <textarea
            id="details"
            name="details"
            rows={5}
            required
            maxLength={3000}
            placeholder="Tell us about your project, goals, and ideal timeline..."
            value={form.details}
            onChange={(e) => updateField("details", e.target.value)}
            aria-invalid={Boolean(fieldErrors.details)}
            className={`${inputBase} resize-y ${
              fieldErrors.details
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/12"
                : "border-[#DCE3F0] focus:border-[#0875EE]"
            }`}
          />
          {!fieldErrors.details && (
            <span aria-hidden="true" className={focusLine} />
          )}
        </div>
        {fieldErrors.details && (
          <p className="mt-1.5 text-[13px] text-red-600">
            {fieldErrors.details}
          </p>
        )}
      </div>

      {/* Neutral redirect note (only shown after opening WhatsApp, never fake "sent" success) */}
      {preparedUrl && (
        <div
          role="status"
          className="flex flex-col gap-2 rounded-sm border border-[#DCFCE7] bg-[#F0FDF4] px-4 py-3.5 text-[13.5px] text-[#14532D] sm:flex-row sm:items-center sm:justify-between"
        >
          <p>
            WhatsApp has been prepared with your enquiry. Please review and
            press <strong>Send</strong> inside WhatsApp.
          </p>
          <a
            href={preparedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-[#15803D] underline underline-offset-4 hover:text-[#14532D]"
          >
            <span>Open WhatsApp</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      )}

      {/* Submit button & supporting helper text */}
      <div className="space-y-3 pt-2">
        <button
          type="submit"
          className="btn-lift group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap rounded-xl bg-gradient-to-r from-[#16A34A] via-[#18984E] to-[#128C7E] px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_28px_rgba(22,163,74,0.32)] transition-all duration-300 hover:shadow-[0_16px_36px_rgba(22,163,74,0.42)] active:scale-[0.98] sm:w-auto sm:px-8"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          />
          <WhatsAppIcon className="relative z-10 h-[18px] w-[18px] shrink-0 transition-transform duration-250 group-hover:scale-110" />
          <span className="relative z-10">Send Enquiry on WhatsApp</span>
          <ArrowUpRight className="relative z-10 h-4 w-4 shrink-0 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>

        <p className="text-center text-[12.5px] text-[#64748B] sm:text-left sm:text-[13px]">
          You&apos;ll be redirected to WhatsApp to send your enquiry.
        </p>
      </div>
    </form>
  );
}
