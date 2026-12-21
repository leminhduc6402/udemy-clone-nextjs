"use client";

import { Editor } from "@tinymce/tinymce-react";
import { useTheme } from "next-themes";
import { useId } from "react";
import { Controller, useFormContext } from "react-hook-form";

import { FormFieldShell } from "./FormFieldShell";
import type { BaseFormFieldProps } from "./types";

interface FormRichTextProps extends BaseFormFieldProps {
  /** TinyMCE API key (defaults to NEXT_PUBLIC_TINYMCE_API_KEY) */
  apiKey?: string;
  /** Editor height in pixels */
  height?: number;
}

/**
 * Rich text editor field powered by TinyMCE, integrated with react-hook-form.
 */
export function FormRichText({
  name,
  label,
  description,
  required,
  disabled,
  orientation,
  className,
  placeholder,
  apiKey,
  height = 350,
}: FormRichTextProps) {
  const id = useId();
  const { control } = useFormContext();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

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
            <Editor
              key={isDark ? "dark" : "light"}
              id={id}
              apiKey={apiKey ?? process.env.NEXT_PUBLIC_TINYMCE_API_KEY}
              disabled={disabled}
              value={value}
              onEditorChange={(content) => field.onChange(content)}
              onBlur={field.onBlur}
              init={{
                height,
                menubar: false,
                placeholder,
                skin: isDark ? "oxide-dark" : "oxide",
                content_css: isDark ? "dark" : "default",
                plugins: [
                  "advlist",
                  "autolink",
                  "lists",
                  "link",
                  "image",
                  "charmap",
                  "preview",
                  "anchor",
                  "searchreplace",
                  "visualblocks",
                  "code",
                  "fullscreen",
                  "insertdatetime",
                  "media",
                  "table",
                  "codesample",
                ],
                toolbar:
                  "undo redo | blocks | " +
                  "bold italic forecolor | alignleft aligncenter " +
                  "alignright alignjustify | bullist numlist outdent indent | " +
                  "codesample link image | removeformat | help",
                // content_style:
                //   "body { font-family: Helvetica, Arial, sans-serif; font-size: 14px; }",
                content_style: `@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap');body { font-family: Manrope,Helvetica,Arial,sans-serif; font-size:14px; line-height: 2; padding-bottom: 32px; } img { max-width: 100%; height: auto; display: block; margin: 0 auto; };`,
              }}
            />
          </FormFieldShell>
        );
      }}
    />
  );
}
