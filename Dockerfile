FROM node:20-alpine AS deps

WORKDIR /app
COPY app/package*.json ./
RUN npm install --production

FROM node:20-alpine

LABEL maintainer="rodnov.ilya777@gmail.com"
LABEL description="Minikube Demo App — показывает имя пода и версию"

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules

COPY app/server.js ./

EXPOSE 3000

ENV PORT=3000
ENV APP_VERSION=v1

CMD ["node", "server.js"]