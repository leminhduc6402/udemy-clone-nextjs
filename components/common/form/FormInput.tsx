"use client";

import { useId } from "react";
import { Controller, useFormContext } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { FormFieldShell } from "./FormFieldShell";
import type { BaseFormFieldProps } from "./types";

interface FormInputProps extends BaseFormFieldProps {
  type?: "text" | "email" | "password" | "url" | "tel" | "search";
  autoComplete?: string;
  inputClassName?: string;
}

/**
 * Text input field connected to react-hook-form via useFormContext().
 */
export function FormInput({
  name,
  label,
  description,
  required,
  disabled,
  orientation,
  className,
  placeholder,
  type = "text",
  autoComplete,
  inputClassName,
}: FormInputProps) {
  const id = useId();
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <FormFieldShell
          id={id}
          label={label}
          description={description}
          required={required}
          invalid={fieldState.invalid}
          error={fieldState.error}
          orientation={orientation}
          className={className}
        >
          <Input
            {...field}
            value={field.value ?? ""}
            id={id}
            type={type}
            placeholder={placeholder}
            disabled={disabled}
            autoComplete={autoComplete}
            aria-invalid={fieldState.invalid}
            className={inputClassName}
          />
        </FormFieldShell>
      )}
    />
  );
}
