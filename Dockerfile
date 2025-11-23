# Stage 1: Build Stage
FROM node:20-alpine AS build

# Set the working directory
WORKDIR /app

# Copy package.json and yarn.lock to install dependencies
COPY package.json yarn.lock ./

# Install project dependencies
RUN yarn install --no-audit --no-fund

# Copy the rest of the project files to the container
COPY . .

# Build the application
ARG VITE_APP_GOOGLE_API_KEY
ARG MODE=production
ENV VITE_BUILD_MODE=$MODE
ENV VITE_APP_API_URL=http://localhost:8000
ENV VITE_APP_GOOGLE_API_KEY=$VITE_APP_GOOGLE_API_KEY
RUN yarn build --mode $VITE_BUILD_MODE

# Stage 2: Serve the app with Nginx
FROM nginx:alpine

# Copy the build output to Nginx's static files directory
COPY --from=build /app/dist /usr/share/nginx/html
# Copy the server block configuration file to the Nginx configuration directory
COPY ./ngnix/default.conf /etc/nginx/conf.d/

# Expose the port that the server will listen on
EXPOSE 8001

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
