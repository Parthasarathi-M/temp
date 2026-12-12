import { afterEach, describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { findBuildContext, matchesWorkspace } from "./build-context";

const roots: string[] = [];
const tree = (files: Record<string, string>): string => {
  const root = mkdtempSync(join(tmpdir(), "build-context-"));
  roots.push(root);
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(join(root, path, ".."), { recursive: true });
    writeFileSync(join(root, path), content);
  }
  return root;
};
afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

describe("findBuildContext", () => {
  test("builds a workspace member from the root, with the root bun.lock", () => {
    const root = tree({
      "package.json": JSON.stringify({ workspaces: ["apps/web", "apps/api"] }),
      "bun.lock": "{}",
      "apps/api/package.json": "{}",
    });
    expect(findBuildContext(join(root, "apps/api"))).toEqual({ context: root, appDir: "apps/api" });
  });

  test("matches glob and object workspace patterns", () => {
    const root = tree({
      "package.json": JSON.stringify({ workspaces: { packages: ["apps/*"] } }),
      "bun.lock": "{}",
      "apps/api/package.json": "{}",
    });
    expect(findBuildContext(join(root, "apps/api")).appDir).toBe("apps/api");
  });

  test("builds a service on its own from its own folder", () => {
    const root = tree({ "api/package.json": "{}", "api/bun.lock": "{}" });
    expect(findBuildContext(join(root, "api"))).toEqual({ context: join(root, "api"), appDir: "." });
  });

  test("ignores a parent workspace that does not list the service, or has no bun.lock", () => {
    const listed = tree({ "package.json": JSON.stringify({ workspaces: ["packages/*"] }), "bun.lock": "{}" });
    expect(findBuildContext(join(listed, "apps/api")).appDir).toBe(".");
    const unlocked = tree({ "package.json": JSON.stringify({ workspaces: ["apps/*"] }) });
    expect(findBuildContext(join(unlocked, "apps/api")).appDir).toBe(".");
  });
});

describe("matchesWorkspace", () => {
  test("matches exact, single-star and double-star patterns", () => {
    expect(matchesWorkspace("apps/api", "apps/api")).toBe(true);
    expect(matchesWorkspace("apps/api", "./apps/*")).toBe(true);
    expect(matchesWorkspace("apps/team/api", "apps/*")).toBe(false);
    expect(matchesWorkspace("apps/team/api", "apps/**")).toBe(true);
  });
});
