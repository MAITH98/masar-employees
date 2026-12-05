// Checkbox with a label and optional helper text; the whole row is a 44px+ touch target.
import { useId, type InputHTMLAttributes } from "react";

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "id"> & {
  label: string;
  helper?: string;
};

export function Checkbox({ label, helper, ...inputProps }: CheckboxProps) {
  const id = useId();
  const helperId = `${id}-helper`;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="flex min-h-11 cursor-pointer items-center gap-3">
        <input
          id={id}
          type="checkbox"
          aria-describedby={helper ? helperId : undefined}
          className="size-5 shrink-0 accent-primary-600"
          {...inputProps}
        />
        <span className="text-neutral-900">{label}</span>
      </label>
      {helper && (
        <p id={helperId} className="ps-8 text-sm text-neutral-600">
          {helper}
        </p>
      )}
    </div>
  );
}
