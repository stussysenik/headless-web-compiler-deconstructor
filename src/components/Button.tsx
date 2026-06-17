import { Button as AriaButton, type ButtonProps } from 'react-aria-components'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../lib/cn'

/** The typed component-variant API — CVA's job in the stack (the role StyleX typing would fill). */
export const button = cva(
  'relative inline-flex items-center justify-center gap-1.5 font-medium whitespace-nowrap select-none border ' +
    'transition-[background-color,border-color,box-shadow,color] duration-100 ease-out outline-none ' +
    'focus-ring data-[disabled]:opacity-45 data-[disabled]:pointer-events-none',
  {
    variants: {
      intent: {
        primary:
          'bg-accent text-white border-accent shadow-e1 hover:bg-accent-press data-[pressed]:bg-accent-press data-[pressed]:scale-[0.985]',
        neutral:
          'bg-surface-high text-ink border-line shadow-e1 hover:border-line-3 hover:bg-paper data-[pressed]:bg-sunken',
        ghost:
          'bg-transparent text-ink-2 border-transparent hover:bg-sunken hover:text-ink data-[pressed]:bg-line',
        quiet:
          'bg-transparent text-ink-3 border-transparent hover:text-ink hover:bg-sunken data-[pressed]:bg-line',
      },
      size: {
        sm: 'h-7 px-2.5 text-[12px] rounded-2',
        md: 'h-8 px-3 text-[13px] rounded-2',
        lg: 'h-9.5 px-4 text-[13.5px] rounded-3',
      },
      icon: { true: 'px-0 aspect-square justify-center', false: '' },
    },
    defaultVariants: { intent: 'neutral', size: 'md', icon: false },
  },
)

export interface BtnProps extends ButtonProps, VariantProps<typeof button> {}

export function Button({ intent, size, icon, className, ...props }: BtnProps) {
  return (
    <AriaButton
      {...props}
      className={(rs) =>
        cn(button({ intent, size, icon }), typeof className === 'function' ? className(rs) : className)
      }
    />
  )
}
