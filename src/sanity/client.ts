import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "./env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Public dataset — content is readable without a token. `useCdn` serves
  // cached, edge-delivered responses which is ideal for a public site.
  useCdn: true,
});
