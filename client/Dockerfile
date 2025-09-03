# ---- Step 1: Build the React app ----
FROM node:18-alpine AS builder

WORKDIR /app

# Copy files and install deps
COPY package.json package-lock.json ./
RUN npm install

# Copy the source code
COPY . .

# Build the React app
RUN npm run build

# ---- Step 2: Serve using Nginx ----
FROM nginx:alpine

# Copy build output to Nginx default public folder
COPY --from=builder /app/dist /usr/share/nginx/html

# Replace default Nginx config (optional)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
