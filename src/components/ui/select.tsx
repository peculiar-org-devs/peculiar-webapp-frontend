import type { ReactNode, SelectHTMLAttributes } from 'react'
import type { VariantProps } from 'class-variance-authority'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { fieldVariants, useFieldProps } from './field'

export type SelectOption = { value: string; label: string }

export type SelectProps = Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'size'
> &
  VariantProps<typeof fieldVariants> & {
    /** Options to render; you can also pass <option> children instead. */
    options?: Array<SelectOption | string>
    /** Text shown while nothing is selected (an empty, non-selectable first option). */
    placeholder?: string
    /** Decorative icon on the left, e.g. <Tag /> from lucide-react. */
    icon?: ReactNode
  }

/** Common dropdown: a styled native <select> (accessible, and uses the OS picker on mobile). */
export function Select({
  variant,
  size,
  options,
  placeholder,
  icon,
  className,
  children,
  ...props
}: SelectProps) {
  const fieldProps = useFieldProps(props)
  return (
    <div className={cn('relative w-full', className)}>
      {icon && (
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute top-1/2 -translate-y-1/2',
            size === 'lg' ? 'left-4 [&_svg]:size-5' : 'left-3.5 [&_svg]:size-4',
            variant === 'onDark'
              ? 'text-violet-light-active'
              : 'text-muted-foreground',
          )}
        >
          {icon}
        </span>
      )}
      <select
        {...props}
        {...fieldProps}
        className={cn(
          fieldVariants({ variant, size }),
          'cursor-pointer appearance-none pr-10',
          icon && (size === 'lg' ? 'pl-12' : 'pl-10'),
          // Same color as an Input placeholder while nothing is selected
          placeholder !== undefined &&
            variant !== 'onDark' &&
            'has-[option[value=""]:checked]:text-muted-foreground',
        )}
      >
        {placeholder !== undefined && (
          <option value="" disabled hidden>
            {placeholder}
          </option>
        )}
        {options?.map((option) => {
          const { value, label } =
            typeof option === 'string'
              ? { value: option, label: option }
              : option
          return (
            <option key={value} value={value}>
              {label}
            </option>
          )
        })}
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2',
          variant === 'onDark' ? 'text-white' : 'text-muted-foreground',
        )}
      />
    </div>
  )
}
