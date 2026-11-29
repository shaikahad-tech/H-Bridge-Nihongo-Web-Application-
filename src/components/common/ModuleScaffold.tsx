import { Hammer } from "lucide-react";
import { PageHeader } from "./PageHeader";

/**
 * Honest scaffold for modules that are designed and schema-backed but not yet
 * built out in this foundation. Communicates the module's purpose and planned
 * capabilities rather than rendering a blank or fake screen.
 */
export function ModuleScaffold({
  title,
  titleJa,
  description,
  capabilities,
  children,
}: {
  title: string;
  titleJa: string;
  description: string;
  capabilities: string[];
  children?: React.ReactNode;
}) {
  return (
    <div>
      <PageHeader title={title} titleJa={titleJa} description={description} />
      <div className="surface p-6">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-[length:var(--text-2xs)] text-muted-foreground">
          <Hammer size={12} /> Module scaffolded · data model & navigation ready
        </div>
        <ul className="grid gap-2 sm:grid-cols-2">
          {capabilities.map((c) => (
            <li
              key={c}
              className="flex items-start gap-2 text-[length:var(--text-sm)] text-foreground"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {c}
            </li>
          ))}
        </ul>
        {children ? <div className="mt-5">{children}</div> : null}
      </div>
    </div>
  );
}
