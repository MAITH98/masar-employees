// Labelled input: label above, required marker, helper text, error below the field.
import { useId, useState, type InputHTMLAttributes, type ReactNode } from "react";

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  label: string;
  helper?: string;
  error?: string;
  requiredLabel?: string;
  /** Element shown inside the input at the end side (e.g. a show-password button). */
  endAdornment?: ReactNode;
};

export function TextField({
  label,
  helper,
  error,
  required,
  requiredLabel = "مطلوب",
  endAdornment,
  className = "",
  ...inputProps
}: TextFieldProps) {
  const id = useId();
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;
  const describedBy = [helper && helperId, error && errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-bold text-neutral-900">
        {label}
        {required && (
          <span className="ms-1 text-error-700" aria-hidden="true">
            *
          </span>
        )}
        {required && <span className="sr-only"> ({requiredLabel})</span>}
      </label>
      <div className="relative">
        <input
          id={id}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={
            "min-h-12 w-full rounded-control border bg-white px-4 text-base text-neutral-900 " +
            "placeholder:text-neutral-500 focus:outline-2 focus:outline-offset-0 focus:outline-primary-600 " +
            (error ? "border-error-700 " : "border-neutral-300 ") +
            (endAdornment ? "pe-12 " : "") +
            className
          }
          {...inputProps}
        />
        {endAdornment && <div className="absolute inset-y-0 end-0 flex items-center pe-1">{endAdornment}</div>}
      </div>
      {helper && (
        <p id={helperId} className="text-sm text-neutral-600">
          {helper}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-sm text-error-700">
          {error}
        </p>
      )}
    </div>
  );
}

type PasswordFieldProps = Omit<TextFieldProps, "type" | "endAdornment"> & {
  showLabel: string;
  hideLabel: string;
};

export function PasswordField({ showLabel, hideLabel, ...props }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  return (
    <TextField
      {...props}
      type={visible ? "text" : "password"}
      endAdornment={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? hideLabel : showLabel}
          aria-pressed={visible}
          className="flex size-11 items-center justify-center rounded-control text-neutral-600 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-primary-600"
        >
          <EyeIcon crossed={visible} />
        </button>
      }
    />
  );
}

function EyeIcon({ crossed }: { crossed: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      {crossed && <path d="M3 3l18 18" />}
    </svg>
  );
}
