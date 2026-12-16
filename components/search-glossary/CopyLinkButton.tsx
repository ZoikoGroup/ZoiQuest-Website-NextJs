"use client";

import { useEffect, useState } from "react";
import { CheckIcon } from "@/components/seo-fundamentals/icons";
import { LinkIcon } from "./icons";

/** Copies the permanent link to a term (page URL + #anchor). */
export default function CopyLinkButton({ anchor }: { anchor: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <button
      type="button"
      onClick={async () => {
        const url = `${window.location.origin}${window.location.pathname}#${anchor}`;
        try {
          await navigator.clipboard.writeText(url);
          setCopied(true);
        } catch {
          // Clipboard blocked: fall back to navigating to the anchor.
          window.location.hash = anchor;
        }
      }}
      className="inline-flex cursor-pointer items-center gap-1.5 text-[14px] font-bold text-[#0A6B66] hover:underline hover:underline-offset-4"
    >
      {copied ? (
        <CheckIcon className="size-3.5" />
      ) : (
        <LinkIcon className="size-3.5" />
      )}
      <span aria-live="polite">{copied ? "Link copied" : "Copy link"}</span>
    </button>
  );
}
