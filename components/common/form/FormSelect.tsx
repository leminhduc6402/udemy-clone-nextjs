"use client";

import { useId } from "react";
import { Controller, useFormContext } from "react-hook-form";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FormFieldShell } from "./FormFieldShell";
import type { BaseFormFieldProps, SelectOption } from "./types";

interface FormSelectProps extends BaseFormFieldProps {
  options: SelectOption[];
  triggerClassName?: string;
}

/**
 * Select dropdown field backed by shadcn/Base UI Select and useFormContext().
 */
export function FormSelect({
  name,
  label,
  description,
  required,
  disabled,
  orientation,
  className,
  placeholder = "Chọn một mục...",
  options,
  triggerClassName,
}: FormSelectProps) {
  const id = useId();
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const selectedOption = options.find((opt) => opt.value === field.value);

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
            <Select
              value={field.value ?? ""}
              onValueChange={(val) => field.onChange(val ?? "")}
              disabled={disabled}
            >
              <SelectTrigger
                id={id}
                aria-invalid={fieldState.invalid}
                className={triggerClassName ?? "w-full"}
              >
                <SelectValue placeholder={placeholder}>
                  {selectedOption ? selectedOption.label : placeholder}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {options.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                  >
                    {option.icon}
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormFieldShell>
        );
      }}
    />
  );
}
