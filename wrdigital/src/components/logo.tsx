export function Logo({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const secondary = variant === "dark" ? "text-ink" : "text-panel-text";

  return (
    <span className={`inline-flex items-baseline gap-1.5 font-display ${className ?? ""}`}>
      <span className={`text-2xl font-bold tracking-tight ${secondary}`}>WR</span>
      <span className={`text-base font-medium ${secondary} opacity-70`}>Digital</span>
    </span>
  );
}
