FROM node:22-bookworm AS build
WORKDIR /repo
COPY package.json package-lock.json turbo.json ./
COPY packages ./packages
COPY apps/web ./apps/web
ARG VITE_APP_API=http://localhost:3000/api/v1
ENV VITE_APP_API=$VITE_APP_API
RUN npm ci
RUN npx turbo build --filter=@bookstore/web

FROM nginx:1.27-alpine
COPY apps/web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /repo/apps/web/dist /usr/share/nginx/html
EXPOSE 80
