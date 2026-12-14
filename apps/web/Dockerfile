FROM node:22-alpine

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@10.0.0 --activate

COPY package.json pnpm-workspace.yaml pnpm-lock.yaml* turbo.json ./
COPY apps/web/package.json ./apps/web/package.json
COPY packages ./packages
RUN pnpm install --frozen-lockfile || pnpm install

COPY apps/web ./apps/web
RUN pnpm --filter @tableturn/web build

EXPOSE 5173

CMD ["pnpm", "--filter", "@tableturn/web", "preview", "--", "--host", "0.0.0.0", "--port", "5173"]
