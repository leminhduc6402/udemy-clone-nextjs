"use client";

import { XIcon } from "lucide-react";
import Image from "next/image";
import { useId } from "react";
import { Controller, useFormContext } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { UploadButton } from "@/utils/uploadthing";
import { FormFieldShell } from "./FormFieldShell";
import type { BaseFormFieldProps } from "./types";

interface FormImageUploadProps extends BaseFormFieldProps {
  endpoint?: "imageUploader";
  allowUrlInput?: boolean;
}

/**
 * Image upload field with preview using UploadThing UploadButton and optional URL input fallback.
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
  endpoint = "imageUploader",
  allowUrlInput = true,
}: FormImageUploadProps) {
  const id = useId();
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const previewUrl = typeof field.value === "string" ? field.value : "";
        const isValidImageSrc =
          previewUrl.startsWith("/") ||
          previewUrl.startsWith("https://") ||
          previewUrl.startsWith("http://");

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
              <div className="border-input bg-control/80 relative flex h-48 w-full items-center justify-center overflow-hidden rounded-lg border border-dashed transition-colors">
                {previewUrl && isValidImageSrc ? (
                  <>
                    <Image
                      src={previewUrl}
                      alt={label ?? "Uploaded preview"}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon-sm"
                      className="absolute top-2 right-2 z-10"
                      onClick={() => field.onChange("")}
                      disabled={disabled}
                      aria-label="Xóa ảnh"
                    >
                      <XIcon className="size-4" />
                    </Button>
                  </>
                ) : (
                  <UploadButton
                    endpoint={endpoint}
                    disabled={disabled}
                    onClientUploadComplete={(res) => {
                      const url = res?.[0]?.ufsUrl || res?.[0]?.url;
                      if (url) {
                        field.onChange(url);
                        toast.add({
                          title: "Tải ảnh lên thành công",
                          type: "success",
                        });
                      }
                    }}
                    onUploadError={(error: Error) => {
                      toast.add({
                        title: "Tải ảnh lên thất bại",
                        description: error.message,
                        type: "error",
                      });
                    }}
                  />
                )}
              </div>

              {allowUrlInput && (
                <Input
                  value={previewUrl}
                  onChange={(e) => field.onChange(e.target.value)}
                  placeholder={placeholder}
                  disabled={disabled}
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
