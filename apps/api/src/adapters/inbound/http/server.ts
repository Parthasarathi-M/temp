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

// Firebase Hosting and the dev proxy forward /api/** with the full path, so every route is
// also served under /api. /health stays unprefixed for the Cloud Run startup probe.
export const startHttpServer = (deps: HttpServerDeps, options: HttpServerOptions): Server<undefined> => {
  const routes = { ...healthRoutes(deps.getHealth), ...noteRoutes(deps) };
  const apiRoutes = Object.fromEntries(Object.entries(routes).map(([path, handler]) => [`/api${path}`, handler]));
  return Bun.serve({
    port: options.port,
    hostname: options.hostname ?? "0.0.0.0",
    routes: { ...routes, ...apiRoutes },
    fetch: () => errorResponse(404, "NOT_FOUND", "route not found"),
    error: toErrorResponse,
  });
};
