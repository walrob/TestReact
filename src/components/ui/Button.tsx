import type { FC, ReactNode, MouseEvent } from "react";

export interface ButtonProps {
  children?: ReactNode;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  type?: "button" | "submit" | "reset";
  variant: "primary" | "secondary" | "danger";
  icon?: ReactNode;
  className?: string;
  disabled?: boolean;
  title?: string;
}

const Button: FC<ButtonProps> = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  icon,
  className = "",
  disabled = false,
  title,
}) => {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 px-4 py-2 font-medium tracking-wide capitalize transition-colors duration-200 transform rounded-lg outline-none focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed";

  const variants: Record<ButtonProps["variant"], string> = {
    primary: "bg-transparent text-blue-600 hover:border-blue-600",
    secondary: "bg-transparent text-slate-600 hover:border-slate-600",
    danger: "bg-transparent text-red-600 hover:border-red-600",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {icon ? (
        <span aria-hidden className="inline-flex items-center">
          {icon}
        </span>
      ) : null}
      {children ? <span className="text-sm">{children}</span> : null}
    </button>
  );
};

export default Button;
