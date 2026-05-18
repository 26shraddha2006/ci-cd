# ============================================================
# Dockerfile for DevOps Web App
# Multi-stage build for smaller, more secure production images
# ============================================================

# ── Stage 1: Build & Test ───────────────────────────────────
FROM node:18-alpine AS builder

# Set working directory inside the container
WORKDIR /app

# Copy package files first (leverages Docker layer caching)
# If these files haven't changed, Docker skips npm install
COPY package*.json ./

# Install ALL dependencies (including devDependencies for testing)
RUN npm ci

# Copy the rest of the application code
COPY . .

# Run tests during build — if tests fail, the image won't be built
RUN npm test

# ── Stage 2: Production ────────────────────────────────────
FROM node:18-alpine AS production

# Set working directory
WORKDIR /app

# Create a non-root user for security
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# Copy package files
COPY package*.json ./

# Install only production dependencies (no devDependencies)
RUN npm ci --only=production && npm cache clean --force

# Copy application source code from builder stage
COPY --from=builder /app/src ./src
COPY --from=builder /app/public ./public

# Change ownership to non-root user
RUN chown -R appuser:appgroup /app

# Switch to non-root user
USER appuser

# Expose the port the app runs on
EXPOSE 3000

# Health check — Docker will periodically check if the app is healthy
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/health || exit 1

# Start the application
CMD ["node", "src/server.js"]
