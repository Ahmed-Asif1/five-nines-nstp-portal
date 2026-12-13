FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci --omit=dev || npm install --omit=dev

COPY tsconfig.json ./
COPY src ./src
COPY adapters/node.ts ./adapters/node.ts

ENV NODE_ENV=production
ENV PORT=3000
ENV APP_VERSION=v1.0

EXPOSE 3000

CMD ["npm", "start"]
