import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Deterministic, last-wins class merge — the stack's `cn()` job (the runtime
 * replacement for StyleX's compile-time merge guarantee). Pair with CVA for
 * variants; never hand-write a stylesheet.
 */
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))
