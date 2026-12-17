"use client";

import { PlusIcon, Trash2Icon } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useFieldArray, useFormContext, useWatch } from "react-hook-form";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
 * Dynamic Q&A array field ({ question, answer }[]) for Course info.qa using useFieldArray and Accordion.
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

  const watchedItems = (useWatch({ control, name }) ?? []) as {
    question?: string;
    answer?: string;
  }[];

  const [openItems, setOpenItems] = useState<string[]>([]);
  const prevLengthRef = useRef(fields.length);

  useEffect(() => {
    if (fields.length > prevLengthRef.current) {
      const newestField = fields[fields.length - 1];
      if (newestField) {
        setOpenItems((prev) =>
          prev.includes(newestField.id) ? prev : [...prev, newestField.id]
        );
      }
    }
    prevLengthRef.current = fields.length;
  }, [fields]);

  const fieldError = errors[name] as { message?: string } | undefined;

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
        {fields.length > 0 && (
          <Accordion
            multiple
            keepMounted
            value={openItems}
            onValueChange={(value) => setOpenItems(value as string[])}
            className="gap-2"
          >
            {fields.map((item, index) => {
              const questionText = watchedItems[index]?.question?.trim();

              return (
                <AccordionItem
                  key={item.id}
                  value={item.id}
                  className="border-border bg-card rounded-lg border px-3 not-last:border-b"
                >
                  <div className="flex items-center gap-2">
                    <div className="min-w-0 flex-1">
                      <AccordionTrigger className="w-full items-center py-3 hover:no-underline">
                        <span className="flex min-w-0 items-center gap-2 pr-2">
                          <span className="bg-muted text-muted-foreground shrink-0 rounded px-2 py-0.5 text-xs font-semibold">
                            #{index + 1}
                          </span>
                          <span className="truncate text-sm font-medium">
                            {questionText || "Câu hỏi chưa có tiêu đề"}
                          </span>
                        </span>
                      </AccordionTrigger>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => remove(index)}
                      disabled={disabled}
                      aria-label="Xóa Q&A"
                      className="shrink-0"
                    >
                      <Trash2Icon className="text-destructive size-4" />
                    </Button>
                  </div>
                  <AccordionContent className="px-0">
                    <div className="flex flex-col gap-2.5 pt-1 pb-2">
                      <Input
                        {...register(`${name}.${index}.question`)}
                        placeholder={questionPlaceholder}
                        disabled={disabled}
                      />
                      <Textarea
                        {...register(`${name}.${index}.answer`)}
                        placeholder={answerPlaceholder}
                        rows={3}
                        disabled={disabled}
                      />
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        )}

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
