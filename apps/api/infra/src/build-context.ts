import { existsSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";

// Where the image builds from. In a bun-workspace monorepo the only lockfile is the root
// bun.lock, so the image builds from the workspace root and installs this service with
// `bun install --filter`; a service on its own builds from its own folder and bun.lock.

export interface BuildContext {
  /** The docker build context: the workspace root, or the service's own folder. */
  readonly context: string;
  /** The service's folder relative to the context ("." on its own); the Dockerfile's APP_DIR. */
  readonly appDir: string;
}

/** The workspace patterns of a package.json (`["apps/*"]` or `{ packages: [...] }`), if any. */
const workspacePatterns = (dir: string): readonly string[] | undefined => {
  try {
    const manifest = JSON.parse(readFileSync(join(dir, "package.json"), "utf8")) as { workspaces?: unknown };
    const workspaces = manifest.workspaces;
    const patterns = Array.isArray(workspaces)
      ? workspaces
      : (workspaces as { packages?: unknown } | undefined)?.packages;
    return Array.isArray(patterns) ? patterns.filter((p): p is string => typeof p === "string") : undefined;
  } catch {
    return undefined;
  }
};

/** Whether `path` (slash-separated) matches a workspace pattern such as `apps/*` or `packages/**`. */
export const matchesWorkspace = (path: string, pattern: string): boolean => {
  const source = pattern
    .replace(/^\.\//, "")
    .replace(/\/+$/, "")
    .split("/")
    .map((part) => (part === "**" ? ".*" : part.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, "[^/]*")))
    .join("/");
  return new RegExp(`^${source}$`).test(path);
};

/**
 * The build context for the service in `serviceDir`: the nearest ancestor that is a bun
 * workspace root (a package.json with `workspaces` naming this folder, and a bun.lock), or
 * else the service's own folder.
 */
export const findBuildContext = (serviceDir: string): BuildContext => {
  const service = resolve(serviceDir);
  for (let dir = dirname(service); dir !== dirname(dir); dir = dirname(dir)) {
    const patterns = workspacePatterns(dir);
    if (!patterns || !existsSync(join(dir, "bun.lock"))) continue;
    const appDir = relative(dir, service).split(sep).join("/");
    if (patterns.some((pattern) => matchesWorkspace(appDir, pattern))) return { context: dir, appDir };
  }
  return { context: service, appDir: "." };
};
