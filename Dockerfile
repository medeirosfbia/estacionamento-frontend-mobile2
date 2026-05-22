FROM node:22 AS base

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

FROM base AS dev

EXPOSE 8081

CMD ["npm", "run", "web:env"]

FROM base AS build
ARG EXPO_PUBLIC_API_BASE_URL=http://localhost:3000
ENV EXPO_PUBLIC_API_BASE_URL=${EXPO_PUBLIC_API_BASE_URL}
ENV API_BASE_URL=${EXPO_PUBLIC_API_BASE_URL}

RUN npx expo export -p web

FROM nginx:1.27-alpine AS prod

COPY --from=build /app/dist /usr/share/nginx/html

RUN printf '%s\n' \
  'server {' \
  '  listen 80;' \
  '  server_name _;' \
  '  root /usr/share/nginx/html;' \
  '  index index.html;' \
  '  location / {' \
  '    try_files $uri /index.html;' \
  '  }' \
  '}' \
  > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]