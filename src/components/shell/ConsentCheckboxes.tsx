"use client";

import React from "react";
import Link from "next/link";

interface ConsentCheckboxesProps {
  agreeContact: boolean;
  agreeOffers: boolean;
  onChange: (field: "agreeContact" | "agreeOffers", value: boolean) => void;
}

export default function ConsentCheckboxes({
  agreeContact,
  agreeOffers,
  onChange,
}: ConsentCheckboxesProps) {
  return (
    <div className="space-y-3 pt-2">
      <label className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-[1.45] text-[#5C6955]">
        <input
          type="checkbox"
          required
          checked={agreeContact}
          onChange={(e) => onChange("agreeContact", e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#BFC9BA] accent-[#1F3B2B]"
        />
        <span>
          I agree to be contacted about this request and have read the{" "}
          <Link
            href="/privacy-policy"
            className="underline underline-offset-2 hover:text-[#1F3B2B]"
          >
            privacy notice
          </Link>
          . No contact will be made in test mode.
        </span>
      </label>

      <label className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-[1.45] text-[#5C6955]">
        <input
          type="checkbox"
          checked={agreeOffers}
          onChange={(e) => onChange("agreeOffers", e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#BFC9BA] accent-[#1F3B2B]"
        />
        <span>
          Keep me informed about Ozotec news and offers.{" "}
          <span className="text-[#6D796B]">optional</span>
        </span>
      </label>
    </div>
  );
}