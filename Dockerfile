# syntax=docker/dockerfile:1.7
ARG BUN_VERSION=1.4.4
FROM oven/bun:${BUN_VERSION}-slim AS base

WORKDIR /usr/src/app

FROM base AS install
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --production
COPY frontend/package.json frontend/bun.lock ./frontend/
RUN cd frontend && bun install --frozen-lockfile

FROM base AS build
COPY . .
COPY --from=install /usr/src/app/node_modules ./node_modules
COPY --from=install /usr/src/app/frontend/node_modules ./frontend/node_modules
RUN cd frontend && bun run build

FROM base AS release
ENV NODE_ENV=production
COPY --from=install /usr/src/app/node_modules ./node_modules
COPY --from=build /usr/src/app/package.json ./package.json
COPY --from=build /usr/src/app/tsconfig.json ./tsconfig.json
COPY --from=build /usr/src/app/server ./server
COPY --from=build /usr/src/app/shared ./shared
COPY --from=build /usr/src/app/frontend/dist ./frontend/dist

USER bun
EXPOSE 3000/tcp
ENTRYPOINT ["bun", "run", "server/index.ts"]
