FROM node:22-bookworm AS build
WORKDIR /repo
COPY package.json package-lock.json turbo.json ./
COPY packages ./packages
COPY apps/api ./apps/api
RUN npm ci
RUN npx turbo build --filter=@bookstore/api

FROM node:22-bookworm
WORKDIR /repo
COPY --from=build /repo /repo
WORKDIR /repo/apps/api
ENV PORT=3000
ENV FRONT_HOST=http://localhost:8000
EXPOSE 3000
CMD ["sh", "-c", "node dist/seed.js && node dist/main.js"]
