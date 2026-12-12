import type { Server } from "bun";
import { healthRoutes } from "./health-routes";
import { noteRoutes, type NoteRoutesDeps } from "./note-routes";
import { errorResponse, toErrorResponse } from "./responses";
import type { GetHealth } from "../../../application/ports/inbound/get-health";

export interface HttpServerDeps extends NoteRoutesDeps {
  readonly getHealth: GetHealth;
}

export interface HttpServerOptions {
  readonly port: number;
  readonly hostname?: string;
}

export const startHttpServer = (deps: HttpServerDeps, options: HttpServerOptions): Server<undefined> => {
  const health = healthRoutes(deps.getHealth);
  const notes = noteRoutes(deps);
  return Bun.serve({
    port: options.port,
    hostname: options.hostname ?? "0.0.0.0",
    // Firebase Hosting and the Vite dev proxy forward the full /api/... path, so every route is also served under /api.
    // /health stays unprefixed too: the Cloud Run startup probe calls it.
    routes: {
      ...health,
      ...notes,
      "/api/health": health["/health"],
      "/api/notes": notes["/notes"],
      "/api/notes/:id": notes["/notes/:id"],
    },
    fetch: () => errorResponse(404, "NOT_FOUND", "route not found"),
    error: toErrorResponse,
  });
};
