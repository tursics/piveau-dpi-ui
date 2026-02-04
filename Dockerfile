# Stage 1: Build the application
FROM node:22.19.0-alpine as builder

WORKDIR /app

# Copy package configuration files
COPY package.json package-lock.json .npmrc piveau-jsonld-1.0.0-beta.22.tgz ./

# Install dependencies
RUN npm install

# Copy the rest of the application source code
COPY . .

# Build the application
RUN npm run build

# Stage 2: Create the production image
FROM nginx:alpine

# Install necessary packages for runtime configuration
RUN apk --no-cache add gettext

# Copy nginx configuration
COPY nginx.vh.default.conf /etc/nginx/conf.d/default.conf

# Remove default nginx welcome page
RUN rm -rf /usr/share/nginx/html/*

# Copy built assets from the builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy i18n files
COPY config/i18n/lang /usr/share/nginx/html/lang

# Copy and make the runtime configuration script executable
COPY runtimeconfig.sh /usr/local/bin/runtimeconfig.sh
# Convert line endings to Unix-style
RUN sed -i 's/\r$//' /usr/local/bin/runtimeconfig.sh
RUN chmod +x /usr/local/bin/runtimeconfig.sh

# Expose the port nginx is listening on
EXPOSE 8080

# The command to run the application
CMD ["/usr/local/bin/runtimeconfig.sh"]
