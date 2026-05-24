import { Field as FormField, FieldContent, FieldError, FieldLabel } from '@/shared/ui/field'

type FormFieldProps = {
  label: string
  error?: string
  children: React.ReactNode
}

export function JournalEntryFormField({ label, error, children }: FormFieldProps) {
  return (
    <FormField>
      <FieldLabel>{label}</FieldLabel>
      <FieldContent>
        {children}
        <FieldError>{error}</FieldError>
      </FieldContent>
    </FormField>
  )
}