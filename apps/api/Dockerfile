# Production image for Cloud Run (listens on $PORT, 8080 there).
#
# Builds from the bun workspace root when the service is in a monorepo, where the only lockfile
# is the root bun.lock; APP_DIR is the service's folder from that root. On its own, the service
# builds from its own folder with APP_DIR=. (infra/src/build-context.ts picks the context.)
#   monorepo, from the repo root:  docker build -f apps/<app>/Dockerfile --build-arg APP_DIR=apps/<app> .
#   on its own, from this folder:  docker build .
ARG APP_DIR=.

# Only the manifests, so the install layer is reused until a package.json or bun.lock changes.
FROM oven/bun:1.3-alpine AS manifests
WORKDIR /src
COPY . .
RUN mkdir /manifests \
 && find . \( -name package.json -o -name bun.lock \) -not -path '*/node_modules/*' \
    | tar -cf - -T - | tar -xf - -C /manifests

FROM oven/bun:1.3-alpine AS deps
ARG APP_DIR
WORKDIR /repo
COPY --from=manifests /manifests ./
RUN if [ "$APP_DIR" = . ]; then \
      bun install --frozen-lockfile --production --ignore-scripts; \
    else \
      bun install --frozen-lockfile --production --ignore-scripts --filter "./$APP_DIR"; \
    fi

FROM oven/bun:1.3-alpine
ARG APP_DIR
ENV NODE_ENV=production PORT=8080
WORKDIR /repo
COPY --from=deps /repo ./
COPY ${APP_DIR}/tsconfig.json ${APP_DIR}/
COPY ${APP_DIR}/src ${APP_DIR}/src
COPY ${APP_DIR}/scripts ${APP_DIR}/scripts
COPY ${APP_DIR}/drizzle ${APP_DIR}/drizzle
WORKDIR /repo/${APP_DIR}
USER bun
EXPOSE 8080
# The image also runs migrations: `bun scripts/migrate.ts` (the Cloud Run migrate job).
CMD ["bun", "src/main.ts"]
