'use client';

import React from 'react';
import Link from 'next/link';

interface ConsentCheckboxesProps {
  agreeContact: boolean;
  agreeOffers: boolean;
  onChange: (field: 'agreeContact' | 'agreeOffers', value: boolean) => void;
}

export default function ConsentCheckboxes({
  agreeContact,
  agreeOffers,
  onChange,
}: ConsentCheckboxesProps) {
  return (
    <div className="space-y-3 pt-2">
      <label className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-relaxed text-neutral-600">
        <input
          type="checkbox"
          required
          checked={agreeContact}
          onChange={(e) => onChange('agreeContact', e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-neutral-300 accent-black"
        />
        <span>
          I agree to be contacted about this request and have read the{' '}
          <Link
            href="/privacy-policy"
            className="font-medium text-black underline underline-offset-4 transition hover:text-neutral-700"
          >
            privacy notice
          </Link>{' '}
          and{' '}
          <Link
            href="/terms-and-conditions"
            className="font-medium text-black underline underline-offset-4 transition hover:text-neutral-700"
          >
            terms &amp; conditions
          </Link>
          .
        </span>
      </label>

      <label className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-relaxed text-neutral-600">
        <input
          type="checkbox"
          checked={agreeOffers}
          onChange={(e) => onChange('agreeOffers', e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-neutral-300 accent-black"
        />
        <span>
          Send me Ozotec news and offers.{' '}
          <span className="text-neutral-400">(optional)</span>
        </span>
      </label>
    </div>
  );
}