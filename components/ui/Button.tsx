import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "danger" | "outline";

type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variants: Record<Variant, string> = {
  primary: "bg-orange-500 text-white hover:bg-orange-600",
  secondary: "bg-slate-700 text-white hover:bg-slate-600",
  danger: "bg-red-500 text-white hover:bg-red-700",
  outline: "border border-orange-500 text-orange-400 hover:bg-slate-800",
};

const sizes: Record<Size, string> = {
  sm: "px-3 py-2 text-sm",
  md: "px-5 py-3 text-sm",
  lg: "px-7 py-4 text-base",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`
            m-1
            inline-flex items-center justify-center
            rounded-lg font-semibold transition
            disabled:opacity-50
            ${variants[variant]}
            ${sizes[size]}
            ${className}
            `}
    >
        {children}
    </button>
  );
}
