# Official lightweight Node.js LTS base image
FROM node:22-alpine

# Set working directory inside the container
WORKDIR /app

# Copy dependency manifests first for layer caching
COPY package*.json ./

# Install production dependencies using npm ci
RUN npm ci --omit=dev

# Copy application source code
COPY . .

# Expose application port
EXPOSE 3000

# Start the Node.js server
CMD ["npm", "start"]
