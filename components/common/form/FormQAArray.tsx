"use client";

import { PlusIcon, Trash2Icon } from "lucide-react";
import { useId } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormFieldShell } from "./FormFieldShell";
import type { BaseFormFieldProps } from "./types";

interface FormQAArrayProps extends BaseFormFieldProps {
  addLabel?: string;
  questionPlaceholder?: string;
  answerPlaceholder?: string;
}

/**
 * Dynamic Q&A array field ({ question, answer }[]) for Course info.qa using useFieldArray.
 */
export function FormQAArray({
  name,
  label,
  description,
  required,
  disabled,
  orientation,
  className,
  addLabel = "Thêm câu hỏi",
  questionPlaceholder = "Câu hỏi...",
  answerPlaceholder = "Câu trả lời...",
}: FormQAArrayProps) {
  const id = useId();
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext();

  const { fields, append, remove } = useFieldArray({
    control,
    name,
  });

  const fieldError = errors[name] as
    | { message?: string }
    | undefined;

  return (
    <FormFieldShell
      id={id}
      label={label}
      description={description}
      required={required}
      invalid={Boolean(fieldError)}
      error={fieldError as never}
      orientation={orientation}
      className={className}
    >
      <div className="flex flex-col gap-3">
        {fields.map((item, index) => (
          <div
            key={item.id}
            className="flex flex-col gap-2 rounded-lg border p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-muted-foreground">
                Q&A #{index + 1}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => remove(index)}
                disabled={disabled}
                aria-label="Xóa Q&A"
              >
                <Trash2Icon className="size-4 text-destructive" />
              </Button>
            </div>
            <Input
              {...register(`${name}.${index}.question`)}
              placeholder={questionPlaceholder}
              disabled={disabled}
            />
            <Textarea
              {...register(`${name}.${index}.answer`)}
              placeholder={answerPlaceholder}
              rows={2}
              disabled={disabled}
            />
          </div>
        ))}

        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => append({ question: "", answer: "" })}
          disabled={disabled}
        >
          <PlusIcon className="size-4" />
          {addLabel}
        </Button>
      </div>
    </FormFieldShell>
  );
}
