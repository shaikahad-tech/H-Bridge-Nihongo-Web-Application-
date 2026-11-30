import { cache } from "react";

// React supplies the request cache in the Server Components runtime.
export const requestCache: typeof cache = cache ?? ((fn) => fn);
