"use client";

import { useId } from "react";
import { Controller, useFormContext } from "react-hook-form";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";
import type { BaseFormFieldProps } from "./types";

interface FormSwitchProps extends BaseFormFieldProps {
  size?: "sm" | "default";
}

/**
 * Boolean toggle switch field with horizontal label/description layout.
 */
export function FormSwitch({
  name,
  label,
  description,
  required,
  disabled,
  orientation = "horizontal",
  className,
  size = "default",
}: FormSwitchProps) {
  const id = useId();
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field
          orientation={orientation}
          data-invalid={fieldState.invalid}
          className={className}
        >
          <FieldContent>
            {label && (
              <FieldLabel htmlFor={id}>
                {label}
                {required && <span className="text-destructive ml-0.5">*</span>}
              </FieldLabel>
            )}
            {description && <FieldDescription>{description}</FieldDescription>}
            {fieldState.invalid && fieldState.error && (
              <FieldError errors={[fieldState.error]} />
            )}
          </FieldContent>
          <Switch
            id={id}
            size={size}
            checked={Boolean(field.value)}
            onCheckedChange={(checked) => field.onChange(checked)}
            disabled={disabled}
            aria-invalid={fieldState.invalid}
          />
        </Field>
      )}
    />
  );
}
