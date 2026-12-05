"use client";

import type { ReactNode } from "react";
import type { FieldError as RHFFieldError } from "react-hook-form";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";

interface FormFieldShellProps {
  id: string;
  label?: string;
  description?: string;
  required?: boolean;
  invalid?: boolean;
  error?: RHFFieldError;
  orientation?: "vertical" | "horizontal" | "responsive";
  className?: string;
  children: ReactNode;
}

/**
 * Shared layout shell for form fields, rendering label, control, description, and validation error.
 */
export function FormFieldShell({
  id,
  label,
  description,
  required,
  invalid,
  error,
  orientation = "vertical",
  className,
  children,
}: FormFieldShellProps) {
  return (
    <Field
      orientation={orientation}
      data-invalid={invalid}
      className={className}
    >
      {label && (
        <FieldLabel htmlFor={id}>
          {label}
          {required && <span className="text-destructive ml-0.5">*</span>}
        </FieldLabel>
      )}
      {children}
      {description && <FieldDescription>{description}</FieldDescription>}
      {invalid && error && <FieldError errors={[error]} />}
    </Field>
  );
}
