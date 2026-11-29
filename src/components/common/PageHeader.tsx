

export function PageHeader({
  title,
  titleJa,
  description,
  action,
}: {
  title: string;
  titleJa?: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-prose">
        {titleJa ? (
          <div lang="ja" className="jp eyebrow mb-2 flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-accent" />
            {titleJa}
          </div>
        ) : null}
        <h1 className="studio-heading relative inline-block font-display text-[length:var(--text-2xl)] font-semibold tracking-tight">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 text-[length:var(--text-base)] leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
