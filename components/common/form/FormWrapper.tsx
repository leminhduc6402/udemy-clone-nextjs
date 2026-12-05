"use client";

import type { ReactNode } from "react";
import {
  FormProvider,
  type FieldValues,
  type SubmitHandler,
  type UseFormReturn,
} from "react-hook-form";

interface FormWrapperProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  onSubmit: SubmitHandler<T>;
  children: ReactNode;
  id?: string;
  className?: string;
  autoComplete?: "on" | "off";
}

/**
 * Wraps a native <form> with react-hook-form's FormProvider so child fields can use useFormContext().
 */
export function FormWrapper<T extends FieldValues>({
  form,
  onSubmit,
  children,
  id,
  className,
  autoComplete = "off",
}: FormWrapperProps<T>) {
  return (
    <FormProvider {...form}>
      <form
        id={id}
        onSubmit={form.handleSubmit(onSubmit)}
        className={className}
        autoComplete={autoComplete}
      >
        {children}
      </form>
    </FormProvider>
  );
}
