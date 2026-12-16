"use client";

import { site } from "@/lib/site";

declare global {
  interface Window {
    openAIReceptionist?: (prefill?: string) => void;
  }
}

/**
 * Opens the embedded AI receptionist if it has loaded; otherwise falls
 * back to email so the button is never dead.
 */
export function AskAssistantButton({
  children,
  prefill,
  className,
}: {
  children: React.ReactNode;
  prefill?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        if (typeof window !== "undefined" && window.openAIReceptionist) {
          window.openAIReceptionist(prefill);
        } else {
          window.location.href = `mailto:${site.email.hello}?subject=${encodeURIComponent("AI services enquiry")}`;
        }
      }}
    >
      {children}
    </button>
  );
}
