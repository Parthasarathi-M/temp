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

// Hosting forwards the full /api/** path to this service, so every route is served under /api
// as well; /health stays unprefixed for the Cloud Run startup probe.
export const startHttpServer = (deps: HttpServerDeps, options: HttpServerOptions): Server<undefined> => {
  const routes = { ...healthRoutes(deps.getHealth), ...noteRoutes(deps) };
  const withApiPrefix = Object.fromEntries(Object.entries(routes).map(([path, route]) => [`/api${path}`, route]));
  return Bun.serve({
    port: options.port,
    hostname: options.hostname ?? "0.0.0.0",
    routes: { ...routes, ...withApiPrefix },
    fetch: () => errorResponse(404, "NOT_FOUND", "route not found"),
    error: toErrorResponse,
  });
};
