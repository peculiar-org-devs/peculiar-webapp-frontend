import type { ReactNode, TextareaHTMLAttributes } from 'react'
import type { VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { fieldVariants, useFieldProps } from './field'

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> &
  Pick<VariantProps<typeof fieldVariants>, 'variant'> & {
    /** Decorative icon at the top-left, e.g. <FileText /> from lucide-react. */
    icon?: ReactNode
  }

/** Common multi-line field, same look as Input. Set the height with `rows` (default 4). */
export function Textarea({
  variant,
  icon,
  className,
  rows = 4,
  ...props
}: TextareaProps) {
  const fieldProps = useFieldProps(props)
  const textarea = (
    <textarea
      rows={rows}
      {...props}
      {...fieldProps}
      // Same styles as Input, but auto height and vertical padding
      className={cn(
        fieldVariants({ variant, size: 'md' }),
        'h-auto resize-y py-3',
        icon && 'pl-10',
        !icon && className,
      )}
    />
  )
  if (!icon) return textarea
  return (
    <div className={cn('relative w-full', className)}>
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute left-3.5 top-3.5 [&_svg]:size-4',
          variant === 'onDark'
            ? 'text-violet-light-active'
            : 'text-muted-foreground',
        )}
      >
        {icon}
      </span>
      {textarea}
    </div>
  )
}
