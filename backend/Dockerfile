# syntax=docker/dockerfile:1.6

FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./

FROM base AS deps
RUN npm ci --omit=dev --omit=optional \
  && npm cache clean --force

FROM base AS builder
RUN npm ci \
  && npm cache clean --force
COPY tsconfig*.json ./
COPY src ./src
RUN npm run build \
  && find dist -name "*.map" -delete 

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY package*.json ./

#USER node

EXPOSE 3000

CMD ["node", "dist/main.js"]
