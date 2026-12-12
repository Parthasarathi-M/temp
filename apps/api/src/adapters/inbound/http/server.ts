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

// Every route is also served under /api: Firebase Hosting and the dev proxy forward the full path.
// /health stays unprefixed too, because the Cloud Run startup probe calls it.
// Every route is also served under /api (Hosting and the dev proxy forward the full path); /health stays
// unprefixed for the Cloud Run startup probe.
const apiRoutes = (deps: HttpServerDeps) => {
  const routes = { ...healthRoutes(deps.getHealth), ...noteRoutes(deps) };
  return { ...routes, ...Object.fromEntries(Object.entries(routes).map(([path, route]) => [`/api${path}`, route])) };
};

export const startHttpServer = (deps: HttpServerDeps, options: HttpServerOptions): Server<undefined> =>
  Bun.serve({
    port: options.port,
    hostname: options.hostname ?? "0.0.0.0",
    routes: apiRoutes(deps),
    fetch: () => errorResponse(404, "NOT_FOUND", "route not found"),
    error: toErrorResponse,
  });
