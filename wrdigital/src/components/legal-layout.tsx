export function LegalLayout({
  title,
  updatedAt,
  children,
}: {
  title: string;
  updatedAt: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8 py-16 sm:py-24">
      <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-3">
        {title}
      </h1>
      <p className="font-mono text-xs text-ink-soft mb-12">
        Última atualização: {updatedAt}
      </p>
      <div className="space-y-8 text-ink-soft [&_h2]:font-display [&_h2]:text-ink [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:mb-3 [&_p]:leading-relaxed [&_li]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5">
        {children}
      </div>
    </div>
  );
}
