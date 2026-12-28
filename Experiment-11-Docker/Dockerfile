# Use an official lightweight Node.js LTS image
FROM node:22-alpine

# Set working directory inside the container
WORKDIR /app

# Copy package manifests first to leverage Docker layer caching
COPY package.json package-lock.json ./

# Install production dependencies only
RUN npm ci --omit=dev

# Copy application source code
COPY server.js ./
COPY models ./models

# Declare the port the server listens on
EXPOSE 3000

# Runtime defaults (override MONGODB_URI via -e or docker-compose; never hardcode secrets)
ENV PORT=3000

# Start the Node.js application
CMD ["npm", "start"]
