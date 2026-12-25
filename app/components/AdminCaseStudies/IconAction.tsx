import type { ButtonHTMLAttributes, ReactNode } from "react";

export default function IconAction({
  label,
  danger,
  children,
  ...rest
}: {
  label: string;
  danger?: boolean;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      className={`inline-flex size-8 items-center justify-center rounded-lg text-slate-500 transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${
        danger
          ? "hover:bg-red-50 hover:text-red-600"
          : "hover:bg-slate-100 hover:text-slate-900"
      }`}
      {...rest}
    >
      {children}
    </button>
  );
}
