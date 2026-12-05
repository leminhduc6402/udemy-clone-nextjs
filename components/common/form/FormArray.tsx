"use client";

import { PlusIcon, Trash2Icon } from "lucide-react";
import { useId } from "react";
import { Controller, useFormContext } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormFieldShell } from "./FormFieldShell";
import type { BaseFormFieldProps } from "./types";

interface FormArrayProps extends BaseFormFieldProps {
  addLabel?: string;
}

/**
 * Dynamic string[] field (e.g., course requirements or benefits) using useFormContext().
 */
export function FormArray({
  name,
  label,
  description,
  required,
  disabled,
  orientation,
  className,
  placeholder = "Nhập nội dung...",
  addLabel = "Thêm mục",
}: FormArrayProps) {
  const id = useId();
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const items: string[] = Array.isArray(field.value) ? field.value : [];

        const handleAdd = () => {
          field.onChange([...items, ""]);
        };

        const handleUpdate = (index: number, nextValue: string) => {
          const updated = items.map((item, idx) =>
            idx === index ? nextValue : item
          );
          field.onChange(updated);
        };

        const handleRemove = (index: number) => {
          field.onChange(items.filter((_, idx) => idx !== index));
        };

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
            <div className="flex flex-col gap-2.5">
              {items.map((item, index) => (
                <div key={`${id}-${index}`} className="flex items-center gap-2">
                  <Input
                    id={index === 0 ? id : `${id}-${index}`}
                    value={item}
                    onChange={(e) => handleUpdate(index, e.target.value)}
                    placeholder={`${placeholder} #${index + 1}`}
                    disabled={disabled}
                    aria-invalid={fieldState.invalid}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => handleRemove(index)}
                    disabled={disabled}
                    aria-label="Xóa mục"
                  >
                    <Trash2Icon className="size-4 text-destructive" />
                  </Button>
                </div>
              ))}

              <Button
                type="button"
                variant="outline"
                size="sm"
                className="w-fit"
                onClick={handleAdd}
                disabled={disabled}
              >
                <PlusIcon className="size-4" />
                {addLabel}
              </Button>
            </div>
          </FormFieldShell>
        );
      }}
    />
  );
}
