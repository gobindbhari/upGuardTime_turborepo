# docker build --network=host -f ./apps/frontend/Dockerfile . -t turbo-frontend

FROM node:22-alpine AS pruner
WORKDIR /app
COPY . .
RUN npm i -g turbo
RUN turbo prune --scope=frontend --docker


FROM node:22-alpine AS installer
WORKDIR /app
COPY --from=pruner /app/out/json/ .
COPY --from=pruner /app/out/pnpm-lock.yaml ./pnpm-lock.yaml
COPY --from=pruner /app/turbo.json ./turbo.json
RUN npm cache clean --force
RUN npm i -g pnpm@latest
RUN pnpm install --frozen-lockfile


FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=installer /app/ .
COPY --from=pruner /app/out/full .
ARG NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
ENV NEXT_PUBLIC_BACKEND_URL=$NEXT_PUBLIC_BACKEND_URL
RUN npm i -g pnpm@latest
RUN pnpm run build --filter=frontend


FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN npm i -g pnpm@latest

COPY --from=builder /app/apps/frontend/.next ./apps/frontend/.next
COPY --from=builder /app/apps/frontend/public ./apps/frontend/public
COPY --from=builder /app/apps/frontend/package.json ./apps/frontend/package.json
COPY --from=builder /app/apps/frontend/next.config.* ./apps/frontend/

WORKDIR /app/apps/frontend
RUN pnpm install


EXPOSE 3000

CMD ["pnpm", "--filter", "frontend", "start"]