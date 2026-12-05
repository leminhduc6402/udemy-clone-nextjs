"use client";

import { useId } from "react";
import { Controller, useFormContext } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { FormFieldShell } from "./FormFieldShell";
import type { BaseFormFieldProps } from "./types";

interface FormNumberProps extends BaseFormFieldProps {
  min?: number;
  max?: number;
  step?: number | "any";
  inputClassName?: string;
}

/**
 * Numeric input field that parses user input into a JS number (or undefined when empty).
 */
export function FormNumber({
  name,
  label,
  description,
  required,
  disabled,
  orientation,
  className,
  placeholder,
  min,
  max,
  step = 1,
  inputClassName,
}: FormNumberProps) {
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
            id={id}
            type="number"
            min={min}
            max={max}
            step={step}
            placeholder={placeholder}
            disabled={disabled}
            aria-invalid={fieldState.invalid}
            className={inputClassName}
            value={field.value ?? ""}
            onChange={(e) => {
              const raw = e.target.value;
              if (raw === "") {
                field.onChange(undefined);
                return;
              }
              const parsed = Number(raw);
              field.onChange(Number.isNaN(parsed) ? undefined : parsed);
            }}
          />
        </FormFieldShell>
      )}
    />
  );
}
