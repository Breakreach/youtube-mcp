import type { z } from "zod";

/** What one network can do, which decides the tools the server exposes. */
export type Caps = {
  /** Followers and reach can be read for the account (default true) */
  stats?: boolean;
  /** The network gives numbers for a post through the shared metrics (default true) */
  metrics?: boolean;
  /** The network has a per-post insights endpoint beyond the shared metrics */
  insights?: boolean;
  /** Comments: true = read and answer, "read" = read only */
  comments?: boolean | "read";
  /** Direct messages can be read and answered through the API */
  dms?: boolean;
  /** Pinterest: a pin goes on a board, so the boards have to be listed */
  boards?: boolean;
  /** What the network calls what gets connected, in the plural: "Pages", "channels" (default "accounts") */
  accounts?: string;
  contentHint?: string;
  mediaHint?: string;
  postNote?: string;
  /** The key the Breakreach API expects for this network's publishing options */
  settingsKey?: string;
  settings?: z.ZodTypeAny;
  /** Extra arguments of the posting tools, each sent to the API under the name in `as` */
  postFields?: Record<string, { schema: z.ZodTypeAny; as: string }>;
};

export type Config = {
  /** The name of the repo and of the package: what people search for */
  network: string;
  /** The network's id in the Breakreach API, when it differs (twitter → x) */
  platform?: string;
  /** The word the tool names carry, when it differs (twitter → post_to_x) */
  tool?: string;
  label: string;
  version: string;
  caps: Caps;
};
