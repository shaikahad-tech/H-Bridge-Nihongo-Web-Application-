import { notFound } from "next/navigation";

// Content Studio has been removed from the application. The route 404s so no
// stale link or bookmark resolves to it.
export default function RemovedContentStudioPage() {
  notFound();
}
