import Link from "next/link";

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  const baseStyles = "inline-flex items-center justify-center font-bold transition-all border-2 border-dark focus:outline-none";
  
  const sizeStyles = {
    sm: "px-4 py-2 text-xs rounded-md",
    md: "px-6 py-3 text-sm rounded-md",
    lg: "px-8 py-4 text-base rounded-lg",
  };

  const variantStyles = {
    primary: "bg-brand-orange text-white btn-shadow hover:bg-orange-600",
    secondary: "bg-white text-dark btn-shadow hover:bg-cream",
    dark: "bg-dark text-cream btn-shadow hover:bg-brand-orange hover:text-white border-dark",
    ghost: "bg-transparent text-dark border-transparent shadow-none hover:text-brand-orange",
    outline: "bg-transparent text-white border-white/60 hover:border-white hover:bg-white/10",
  };

  const combinedStyles = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedStyles} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedStyles} {...props}>
      {children}
    </button>
  );
}
