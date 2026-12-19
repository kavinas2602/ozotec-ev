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
      <label className="flex cursor-pointer items-start gap-2.5 text-sm leading-relaxed text-[#55645B]">
        <input
          type="checkbox"
          required
          checked={agreeContact}
          onChange={(e) => onChange('agreeContact', e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 rounded border-[#CFD9CA] accent-[#1F4532] cursor-pointer"
        />
        <span>
          I agree to be contacted about this request and have read the{' '}
          <Link
            href="/privacy-policy"
            className="font-medium text-[#1F4532] underline underline-offset-4 hover:text-[#173628]"
          >
            privacy notice
          </Link>{' '}
          and{' '}
          <Link
            href="/terms-and-conditions"
            className="font-medium text-[#1F4532] underline underline-offset-4 hover:text-[#173628]"
          >
            terms & conditions
          </Link>
          . No contact will be made in test mode.
        </span>
      </label>

      <label className="flex cursor-pointer items-start gap-2.5 text-sm leading-relaxed text-[#55645B]">
        <input
          type="checkbox"
          checked={agreeOffers}
          onChange={(e) => onChange('agreeOffers', e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 rounded border-[#CFD9CA] accent-[#1F4532] cursor-pointer"
        />
        <span>
          Keep me informed about Ozotec news and offers.{' '}
          <span className="text-[#64736A]">(optional)</span>
        </span>
      </label>
    </div>
  );
}