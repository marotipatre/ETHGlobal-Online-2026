import { ButtonHTMLAttributes, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: "primary" | "secondary" | "accent" | "tertiary";
    size?: "sm" | "md" | "lg";
    className?: string;
}

export function Button({
    children,
    variant = "primary",
    size = "md",
    className,
    ...props
}: ButtonProps) {
    const baseStyles =
        "inline-flex items-center justify-center neo-button disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-[var(--primary)] text-on-primary hover:bg-[var(--primary-strong)]",
        secondary: "border-control-line bg-card-bg text-primary hover:border-primary hover:bg-primary/5",
        accent: "bg-accent text-foreground hover:bg-accent/75",
        tertiary: "bg-tertiary text-on-primary hover:bg-tertiary/90",
    };

    const sizes = {
        sm: "px-3 py-2 text-xs",
        md: "px-5 py-2.5 text-sm",
        lg: "px-6 py-3.5 text-base",
    };

    return (
        <button
            className={twMerge(baseStyles, variants[variant], sizes[size], className)}
            {...props}
        >
            {children}
        </button>
    );
}
