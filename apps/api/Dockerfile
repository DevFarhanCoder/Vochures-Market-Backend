# Simple dev Dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package.json .
COPY apps/api/package.json apps/api/
RUN npm install --workspaces
COPY . .
WORKDIR /app/apps/api
RUN npm run build || true
EXPOSE 4000
CMD ["npm", "run", "dev"]
