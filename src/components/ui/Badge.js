export default function Badge({
  children,
  color = "dark",
  className = "",
}) {
  const colors = {
    dark: "bg-dark text-white border-dark",
    white: "bg-white text-dark border-dark",
    orange: "bg-brand-orange text-white border-dark",
    green: "bg-brand-green text-dark border-dark",
    yellow: "bg-brand-yellow text-dark border-dark",
    purple: "bg-brand-purple text-white border-dark",
    lightOrange: "bg-brand-orange/10 text-brand-orange border-brand-orange",
    lightGreen: "bg-brand-green/20 text-brand-green border-brand-green/50",
  };

  return (
    <span
      className={`inline-flex items-center justify-center px-3 py-1 text-xs font-bold rounded-full border ${colors[color]} ${className}`}
    >
      {children}
    </span>
  );
}
