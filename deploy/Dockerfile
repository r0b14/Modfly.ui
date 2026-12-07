# Contexto de build: raiz do monorepo. Alvos: docs e storybook.
FROM node:22.23.2-slim AS base
ENV NEXT_TELEMETRY_DISABLED=1 STORYBOOK_DISABLE_TELEMETRY=1 TURBO_TELEMETRY_DISABLED=1
RUN npm install -g pnpm@9.0.0
WORKDIR /repo

FROM base AS deps
COPY . .
# Só a raiz, o site, o Storybook e suas dependências; do curso-template só entram os estilos que o Storybook usa.
RUN pnpm install --frozen-lockfile \
    --filter modfly-ui-monorepo --filter docs... --filter storybook...

FROM deps AS docs-build
# Endereço público usado em canonical, sitemap e Open Graph (fixado no build).
ARG NEXT_PUBLIC_SITE_URL=https://modfly.design
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL NEXT_OUTPUT=standalone
RUN pnpm --filter docs build

FROM deps AS storybook-build
RUN pnpm exec turbo build --filter=storybook

FROM node:22.23.2-slim AS docs
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000
WORKDIR /app
COPY --from=docs-build --chown=node:node /repo/apps/docs/.next/standalone ./
COPY --from=docs-build --chown=node:node /repo/apps/docs/.next/static ./apps/docs/.next/static
COPY --from=docs-build --chown=node:node /repo/apps/docs/public ./apps/docs/public
USER node
EXPOSE 3000
CMD ["node", "apps/docs/server.js"]

FROM nginx:stable-alpine AS storybook
COPY deploy/storybook.nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=storybook-build /repo/apps/storybook/storybook-static /usr/share/nginx/html
