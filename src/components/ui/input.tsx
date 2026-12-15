import type { InputHTMLAttributes, ReactNode } from 'react'
import type { VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { fieldVariants, useFieldProps } from './field'

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> &
  VariantProps<typeof fieldVariants> & {
    /** Decorative icon inside the field, e.g. <Search /> from lucide-react. */
    icon?: ReactNode
    /** Side the icon goes on. Default: left. */
    iconPosition?: 'left' | 'right'
    /** Extra classes for the <input> itself when there's an icon (className then goes to the wrapper). */
    inputClassName?: string
  }

/**
 * Common text field for every text-like type (text, email, password, number, tel, date...).
 * Accepts everything a native <input> does (value, onChange, name, required...).
 */
export function Input({
  variant,
  size,
  icon,
  iconPosition = 'left',
  className,
  inputClassName,
  type = 'text',
  ...props
}: InputProps) {
  const iconPadding =
    size === 'lg'
      ? iconPosition === 'left'
        ? 'pl-12'
        : 'pr-12'
      : iconPosition === 'left'
        ? 'pl-10'
        : 'pr-10'
  const fieldProps = useFieldProps(props)
  const input = (
    <input
      type={type}
      {...props}
      {...fieldProps}
      className={cn(
        fieldVariants({ variant, size }),
        icon && iconPadding,
        icon ? inputClassName : className,
      )}
    />
  )
  if (!icon) return input
  return (
    <div className={cn('relative w-full', className)}>
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute top-1/2 -translate-y-1/2',
          size === 'lg' ? '[&_svg]:size-5' : '[&_svg]:size-4',
          iconPosition === 'left'
            ? size === 'lg'
              ? 'left-4'
              : 'left-3.5'
            : size === 'lg'
              ? 'right-4'
              : 'right-3.5',
          variant === 'onDark'
            ? 'text-violet-light-active'
            : 'text-muted-foreground',
        )}
      >
        {icon}
      </span>
      {input}
    </div>
  )
}
