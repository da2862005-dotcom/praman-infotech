"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable — silent fallback
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Email copied to clipboard" : `Copy ${email}`}
      className="inline-flex items-center gap-1.5 rounded-sm border border-[#E6EAF2] bg-white px-3 py-1.5 text-[12.5px] font-semibold text-[#101A40] transition-colors duration-200 hover:border-[#0868E8]/45 hover:bg-[#F5F9FF] hover:text-[#0868E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0868E8]"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-600" />
          <span className="text-emerald-700">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          <span>Copy Email</span>
        </>
      )}
    </button>
  );
}
