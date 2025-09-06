
FROM node:22-alpine AS pruner
WORKDIR /app
COPY . .
RUN npm i -g turbo
RUN turbo prune --scope=@repo/workersavetodb --docker


FROM node:22-alpine AS installer
WORKDIR /app
COPY --from=pruner /app/out/json/ .
COPY --from=pruner /app/out/pnpm-lock.yaml ./pnpm-lock.yaml
COPY --from=pruner /app/turbo.json ./turbo.json
RUN npm i -g pnpm@latest
RUN pnpm install --frozen-lockfile


FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=installer /app/ .
COPY --from=pruner /app/out/full .
RUN npm i -g pnpm@latest
RUN pnpm run build --filter=@repo/workersavetodb


FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/ .

# EXPOSE 5000

CMD ["node", "./apps/workerSaveToDB/dist/index.js"]