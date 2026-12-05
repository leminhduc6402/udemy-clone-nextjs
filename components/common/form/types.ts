import type { ReactNode } from "react";

export interface BaseFormFieldProps {
  /** Field name matching the react-hook-form schema */
  name: string;
  /** Visible label for the field */
  label?: string;
  /** Helper text displayed below the input */
  description?: string;
  /** Marks the field as required with an asterisk */
  required?: boolean;
  /** Disables the underlying input control */
  disabled?: boolean;
  /** Layout orientation for the Field wrapper */
  orientation?: "vertical" | "horizontal" | "responsive";
  /** Additional classes for the outer Field container */
  className?: string;
  /** Placeholder text when applicable */
  placeholder?: string;
}

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
  icon?: ReactNode;
}
