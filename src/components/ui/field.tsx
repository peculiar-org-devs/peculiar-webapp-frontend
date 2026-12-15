import {
  createContext,
  useContext,
  useId,
  type AriaAttributes,
  type ReactNode,
} from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/**
 * Shared look of Input, Select and Textarea. Colors come from the design tokens in styles.css.
 *
 * variant:
 *  - default  white field with a border, for light screens
 *  - onDark   violet field, for violet/dark backgrounds (waitlist, signup)
 */
export const fieldVariants = cva(
  [
    'w-full rounded-lg outline-none',
    'transition-[color,background-color,border-color,box-shadow] duration-200 ease-out',
    'disabled:cursor-not-allowed disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: [
          'border border-input bg-white text-ink placeholder:text-muted-foreground',
          'hover:border-violet-light-active',
          'focus:border-violet-normal focus:ring-3 focus:ring-violet-normal/15',
          'aria-invalid:border-destructive aria-invalid:focus:ring-destructive/15',
        ],
        onDark: [
          'border border-transparent bg-field-on-violet text-white placeholder:text-violet-light-active',
          'hover:border-white/20',
          'focus:border-white/40 focus:ring-3 focus:ring-white/15',
          'aria-invalid:border-destructive',
        ],
      },
      size: {
        sm: 'h-9 px-3 text-xs',
        md: 'h-11 px-4 text-sm',
        lg: 'h-14 px-5 text-base',
      },
    },
    defaultVariants: { variant: 'default', size: 'md' },
  },
)

type FieldContextValue = { id: string; describedBy?: string; invalid: boolean }

const FieldContext = createContext<FieldContextValue | null>(null)

/** Lets Input/Select/Textarea pick up the id and aria attributes of the Field around them. */
export function useFieldProps(props: {
  id?: string
  'aria-describedby'?: string
  'aria-invalid'?: AriaAttributes['aria-invalid']
}) {
  const field = useContext(FieldContext)
  return {
    id: props.id ?? field?.id,
    'aria-describedby': props['aria-describedby'] ?? field?.describedBy,
    'aria-invalid': props['aria-invalid'] ?? (field?.invalid || undefined),
  }
}

type FieldProps = {
  label?: ReactNode
  /** Helper text under the control (hidden while there's an error). */
  hint?: ReactNode
  /** Error message under the control; also marks the control as invalid. */
  error?: ReactNode
  /** Use on violet/dark backgrounds. */
  onDark?: boolean
  className?: string
  children: ReactNode
}

/**
 * Label + control + hint/error, with the id and aria attributes wired up.
 *
 *   <Field label="Email" error={errors.email}>
 *     <Input type="email" />
 *   </Field>
 */
export function Field({
  label,
  hint,
  error,
  onDark = false,
  className,
  children,
}: FieldProps) {
  const id = useId()
  const messageId = `${id}-message`
  const message = error || hint
  return (
    <FieldContext.Provider
      value={{
        id,
        describedBy: message ? messageId : undefined,
        invalid: !!error,
      }}
    >
      <div className={cn('flex flex-col gap-1.5', className)}>
        {label && (
          <label
            htmlFor={id}
            className={cn(
              'text-sm font-medium',
              onDark ? 'text-white' : 'text-ink',
            )}
          >
            {label}
          </label>
        )}
        {children}
        {message && (
          <p
            id={messageId}
            role={error ? 'alert' : undefined}
            className={cn(
              'text-xs',
              // Red text is hard to read on violet, so errors on dark backgrounds get a solid pill
              error && !onDark && 'text-destructive',
              error &&
                onDark &&
                'w-fit rounded-md bg-destructive px-2 py-1 text-white',
              !error &&
                (onDark ? 'text-violet-light-active' : 'text-muted-foreground'),
            )}
          >
            {message}
          </p>
        )}
      </div>
    </FieldContext.Provider>
  )
}
