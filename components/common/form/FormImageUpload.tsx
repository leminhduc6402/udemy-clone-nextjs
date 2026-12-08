"use client";

import { ImagePlusIcon, Loader2Icon, XIcon } from "lucide-react";
import { useId, useRef, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormFieldShell } from "./FormFieldShell";
import type { BaseFormFieldProps } from "./types";

interface FormImageUploadProps extends BaseFormFieldProps {
  /** Optional async uploader returning the hosted image URL; falls back to object URL preview if omitted */
  onUpload?: (file: File) => Promise<string>;
  accept?: string;
  allowUrlInput?: boolean;
}

/**
 * Image upload field with preview, optional async upload handler, and optional URL input fallback.
 */
export function FormImageUpload({
  name,
  label,
  description,
  required,
  disabled,
  orientation,
  className,
  placeholder = "https://...",
  onUpload,
  accept = "image/*",
  allowUrlInput = true,
}: FormImageUploadProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const { control } = useFormContext();
  const [isUploading, setIsUploading] = useState(false);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const previewUrl = typeof field.value === "string" ? field.value : "";

        const handleFileChange = async (
          e: React.ChangeEvent<HTMLInputElement>
        ) => {
          const file = e.target.files?.[0];
          if (!file) return;

          if (!onUpload) {
            field.onChange(URL.createObjectURL(file));
            return;
          }

          setIsUploading(true);
          try {
            const uploadedUrl = await onUpload(file);
            field.onChange(uploadedUrl);
          } finally {
            setIsUploading(false);
            if (inputRef.current) inputRef.current.value = "";
          }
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
            <div className="flex flex-col gap-3">
              <div className="border-input bg-muted/30 relative flex h-48 w-full items-center justify-center overflow-hidden rounded-lg border border-dashed">
                {previewUrl ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={previewUrl}
                      alt={label ?? "Uploaded preview"}
                      className="size-full object-cover"
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon-sm"
                      className="absolute top-2 right-2"
                      onClick={() => field.onChange("")}
                      disabled={disabled || isUploading}
                      aria-label="Xóa ảnh"
                    >
                      <XIcon className="size-4" />
                    </Button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    disabled={disabled || isUploading}
                    className="text-muted-foreground hover:text-foreground flex flex-col items-center gap-2 text-sm disabled:opacity-50"
                  >
                    {isUploading ? (
                      <Loader2Icon className="size-6 animate-spin" />
                    ) : (
                      <ImagePlusIcon className="size-6" />
                    )}
                    <span>
                      {isUploading ? "Đang tải ảnh..." : "Chọn ảnh tải lên"}
                    </span>
                  </button>
                )}

                <input
                  ref={inputRef}
                  id={id}
                  type="file"
                  accept={accept}
                  onChange={handleFileChange}
                  disabled={disabled || isUploading}
                  className="hidden"
                />
              </div>

              {allowUrlInput && (
                <Input
                  value={previewUrl}
                  onChange={(e) => field.onChange(e.target.value)}
                  placeholder={placeholder}
                  disabled={disabled || isUploading}
                  aria-invalid={fieldState.invalid}
                />
              )}
            </div>
          </FormFieldShell>
        );
      }}
    />
  );
}
