"use client";

import { useId } from "react";
import { Controller, useFormContext } from "react-hook-form";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";
import { FormFieldShell } from "./FormFieldShell";
import type { BaseFormFieldProps } from "./types";

interface FormTextareaProps extends BaseFormFieldProps {
  rows?: number;
  maxLength?: number;
  showCount?: boolean;
  textareaClassName?: string;
}

/**
 * Textarea field with optional character counter via InputGroupTextarea.
 */
export function FormTextarea({
  name,
  label,
  description,
  required,
  disabled,
  orientation,
  className,
  placeholder,
  rows = 4,
  maxLength,
  showCount = false,
  textareaClassName,
}: FormTextareaProps) {
  const id = useId();
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const value = typeof field.value === "string" ? field.value : "";

        return (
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
            {showCount ? (
              <InputGroup>
                <InputGroupTextarea
                  {...field}
                  value={value}
                  id={id}
                  rows={rows}
                  maxLength={maxLength}
                  placeholder={placeholder}
                  disabled={disabled}
                  aria-invalid={fieldState.invalid}
                  className={textareaClassName}
                />
                <InputGroupAddon align="block-end">
                  <InputGroupText className="tabular-nums">
                    {maxLength
                      ? `${value.length}/${maxLength}`
                      : `${value.length} ký tự`}
                  </InputGroupText>
                </InputGroupAddon>
              </InputGroup>
            ) : (
              <Textarea
                {...field}
                value={value}
                id={id}
                rows={rows}
                maxLength={maxLength}
                placeholder={placeholder}
                disabled={disabled}
                aria-invalid={fieldState.invalid}
                className={textareaClassName}
              />
            )}
          </FormFieldShell>
        );
      }}
    />
  );
}
