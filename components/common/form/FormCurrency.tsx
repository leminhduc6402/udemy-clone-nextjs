"use client";

import { useId } from "react";
import { Controller, useFormContext } from "react-hook-form";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { FormFieldShell } from "./FormFieldShell";
import type { BaseFormFieldProps } from "./types";

interface FormCurrencyProps extends BaseFormFieldProps {
  /** Currency suffix label displayed inside the input (default: "VNĐ") */
  currency?: string;
  /** Locale used for thousand-separator formatting (default: "en-US") */
  locale?: string;
  inputClassName?: string;
}

function formatCurrencyDisplay(value: unknown, locale: string): string {
  if (value === undefined || value === null || value === "") return "";
  const num = typeof value === "number" ? value : Number(value);
  if (Number.isNaN(num)) return "";
  return new Intl.NumberFormat(locale).format(num);
}

/**
 * Currency input that displays thousand-separated numbers while storing a raw number in form state.
 */
export function FormCurrency({
  name,
  label,
  description,
  required,
  disabled,
  orientation,
  className,
  placeholder = "0",
  currency = "VNĐ",
  locale = "en-US",
  inputClassName,
}: FormCurrencyProps) {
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
          <InputGroup>
            <InputGroupInput
              id={id}
              name={field.name}
              ref={field.ref}
              onBlur={field.onBlur}
              type="text"
              inputMode="numeric"
              placeholder={placeholder}
              disabled={disabled}
              aria-invalid={fieldState.invalid}
              className={inputClassName}
              value={formatCurrencyDisplay(field.value, locale)}
              onChange={(e) => {
                const digitsOnly = e.target.value.replace(/\D/g, "");
                if (digitsOnly === "") {
                  field.onChange(undefined);
                  return;
                }
                field.onChange(Number(digitsOnly));
              }}
            />
            {currency && (
              <InputGroupAddon align="inline-end">
                <InputGroupText>{currency}</InputGroupText>
              </InputGroupAddon>
            )}
          </InputGroup>
        </FormFieldShell>
      )}
    />
  );
}
