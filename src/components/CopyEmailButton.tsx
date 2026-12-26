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
      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#DCE5F4] bg-[#F8FAFE] px-3 py-1.5 text-[12.5px] font-semibold text-[#101A40] transition-all duration-200 hover:border-[#0875EE]/50 hover:bg-[#EEF5FF] hover:text-[#0875EE] active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0875EE]"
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
