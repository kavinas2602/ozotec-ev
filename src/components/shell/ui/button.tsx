'use client';

import * as React from 'react';
import { Button as ButtonPrimitive } from '@base-ui/react/button';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-none font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4532]/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cursor-pointer',
  {
    variants: {
      variant: {
        // 1. PRIMARY BUTTON: Main section action
        default:
          'bg-[#1F4532] text-white text-sm hover:bg-[#173526] active:bg-[#12291d]',

        // 2. SECONDARY BUTTON: Supporting / paired alternative action
        secondary:
          'border border-[#1F4532] bg-transparent text-[#1F4532] text-sm hover:bg-[#1F4532] hover:text-white',

        // 3. CTA BUTTON: High-intent conversion (Test Ride / Booking / Enquiry)
        cta:
          'bg-[#1F4532] text-white text-xs font-semibold uppercase tracking-[0.18em] shadow-sm hover:bg-[#163324] hover:shadow-md active:translate-y-px',

        // Utility variants for UI chrome
        outline:
          'border border-neutral-300 bg-white text-neutral-900 text-sm hover:border-neutral-900 hover:bg-neutral-50',
        ghost:
          'bg-transparent text-neutral-700 text-sm hover:bg-neutral-100 hover:text-neutral-950',
      },
      size: {
        default: 'h-10 px-5 py-2',
        sm: 'h-8 px-3.5 text-xs',
        lg: 'h-12 px-8',
        cta: 'h-12 px-7',
        icon: 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends ButtonPrimitive.Props,
    VariantProps<typeof buttonVariants> {}

function Button({
  className,
  variant,
  size,
  nativeButton,
  ...props
}: ButtonProps) {
  const resolvedSize = size ?? (variant === 'cta' ? 'cta' : 'default');
  const isNative = nativeButton ?? (props.render ? false : true);

  return (
    <ButtonPrimitive
      data-slot="button"
      nativeButton={isNative}
      className={cn(buttonVariants({ variant, size: resolvedSize, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };