import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Shared button styles. Colors come from the design tokens in styles.css.
 *
 * variant:
 *  - primary   violet (Design Guide "Primary button")
 *  - accent    lighter violet, for the landing page actions ("Find Vendor")
 *  - soft      pale violet, for repeated actions in cards ("Hire")
 *  - secondary yellow with violet text
 *  - dark      black, e.g. "Join Waitlist" in the navbar
 *  - light     white, for violet/dark backgrounds (waitlist form)
 *  - outline   violet border, transparent background
 *  - neutral   gray border, white background (Cancel, "Continue with Google"...)
 *  - ghost     no background until hover (icon buttons, close buttons)
 *  - link      text only, e.g. "Login"
 *  - linkOnDark text only, for violet/dark backgrounds (e.g. "Sign in" on the signup card)
 *  - success   approve/confirm actions (green)
 *  - danger    destructive actions
 */
export const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium cursor-pointer',
    'transition-colors duration-200 ease-out',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-normal',
    'disabled:cursor-not-allowed disabled:opacity-50',
    '[&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        primary:
          'bg-violet-normal text-surface hover:bg-violet-normal-hover active:bg-violet-normal-active',
        accent:
          'bg-primary-400 text-white hover:bg-violet-normal active:bg-violet-normal-active',
        soft: 'bg-primary-50 text-primary-400 hover:bg-primary-400 hover:text-white active:bg-violet-normal',
        secondary:
          'bg-yellow-normal text-violet-normal hover:bg-yellow-normal-hover active:bg-yellow-normal-active',
        dark: 'bg-black text-white hover:bg-violet-dark active:bg-violet-darker',
        light:
          'bg-white text-black hover:bg-violet-light-hover active:bg-violet-light-active',
        outline:
          'border border-violet-normal text-violet-normal hover:bg-violet-light active:bg-violet-light-hover',
        neutral:
          'border border-input bg-white text-ink hover:bg-muted active:bg-violet-light',
        ghost: 'text-ink hover:bg-violet-light active:bg-violet-light-hover',
        link: 'text-violet-normal hover:text-violet-normal-hover hover:underline underline-offset-4',
        linkOnDark:
          'text-yellow-normal hover:text-yellow-light-active underline underline-offset-4',
        success: 'bg-success text-white hover:bg-success-hover',
        danger: 'bg-destructive text-white hover:bg-destructive/85',
      },
      size: {
        sm: 'h-9 px-3 text-xs [&_svg]:size-3.5',
        md: 'h-11 px-4 text-sm [&_svg]:size-4',
        lg: 'h-12 px-6 text-base [&_svg]:size-5',
        xl: 'h-13 px-7 text-lg [&_svg]:size-5',
        icon: 'size-10 [&_svg]:size-5',
        iconSm: 'size-8 [&_svg]:size-4',
      },
    },
    compoundVariants: [
      // Text links don't need a box around them
      { variant: ['link', 'linkOnDark'], className: 'h-auto px-0' },
    ],
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

type ContentProps = {
  /** Icon element, e.g. <ArrowRight /> from lucide-react. */
  icon?: ReactNode
  /** Side of the label the icon goes on. Default: right. */
  iconPosition?: 'left' | 'right'
  /** Shows a spinner instead of the icon and disables the button. */
  loading?: boolean
  children?: ReactNode
}

function ButtonContent({
  icon,
  iconPosition = 'right',
  loading,
  children,
}: ContentProps) {
  const shownIcon = loading ? (
    <Loader2 className="animate-spin" aria-hidden="true" />
  ) : (
    icon
  )
  return (
    <>
      {iconPosition === 'left' && shownIcon}
      {children}
      {iconPosition === 'right' && shownIcon}
    </>
  )
}

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> &
  ContentProps

/** Common button. Defaults: variant "primary", size "md", type "button", icon on the right. */
export function Button({
  variant,
  size,
  icon,
  iconPosition,
  loading = false,
  className,
  children,
  disabled,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      <ButtonContent icon={icon} iconPosition={iconPosition} loading={loading}>
        {children}
      </ButtonContent>
    </button>
  )
}

export type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  VariantProps<typeof buttonVariants> &
  Omit<ContentProps, 'loading'>

/** Same look as Button, for navigation (renders an <a>). */
export function ButtonLink({
  variant,
  size,
  icon,
  iconPosition,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a className={cn(buttonVariants({ variant, size }), className)} {...props}>
      <ButtonContent icon={icon} iconPosition={iconPosition}>
        {children}
      </ButtonContent>
    </a>
  )
}
