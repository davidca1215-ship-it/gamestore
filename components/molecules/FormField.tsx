'use client'

// ─────────────────────────────────────────────
// Molecule — FormField
// Label + Input combo that auto-tracks GA4 form errors
// ─────────────────────────────────────────────

import { useEffect, useRef } from 'react'
import { Input } from '@/components/atoms/Input'
import { useAnalytics } from '@/hooks/useAnalytics'
import type { InputHTMLAttributes } from 'react'

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  helpText?: string
  fieldName: string   // used for GA4 event field_name
}

export function FormField({ label, error, helpText, fieldName, ...inputProps }: FormFieldProps) {
  const { trackFormValidationError } = useAnalytics()
  const prevError = useRef<string | undefined>(undefined)

  // Track only when a new validation error appears for this field
  useEffect(() => {
    if (error && error !== prevError.current) {
      trackFormValidationError(fieldName, error)
    }
    prevError.current = error
  }, [error, fieldName, trackFormValidationError])

  return (
    <Input
      label={label}
      error={error}
      helpText={helpText}
      id={fieldName}
      {...inputProps}
    />
  )
}
