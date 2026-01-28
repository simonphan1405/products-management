# ============================================
# Dockerfile for Vite React Application
# ============================================
# This file builds a Docker image for our React frontend

# --------------------------------------------
# Step 1: Choose Base Image
# --------------------------------------------
# node:18-alpine = Official Node.js version 18 (Alpine Linux - smaller size)
# Alpine is a minimal Linux distribution, perfect for containers
FROM node:18-alpine

# --------------------------------------------
# Step 2: Set Working Directory
# --------------------------------------------
# All commands will run in /app directory
WORKDIR /app

# --------------------------------------------
# Step 3: Copy Package Files First
# --------------------------------------------
# Copy package.json and package-lock.json (if exists)
# Why copy these first? Docker caching!
# If package.json doesn't change, npm install won't run again
COPY package.json package-lock.json* ./

# --------------------------------------------
# Step 4: Install Dependencies
# --------------------------------------------
# npm install = Install all packages listed in package.json
# This installs React, Vite, and other dependencies
RUN npm install

# --------------------------------------------
# Step 5: Copy Application Code
# --------------------------------------------
# Copy everything else (src/, index.html, vite.config.js, etc.)
COPY . .

# --------------------------------------------
# Step 6: Expose Port
# --------------------------------------------
# Vite dev server runs on port 5173 by default
EXPOSE 5173

# --------------------------------------------
# Step 7: Start Development Server
# --------------------------------------------
# npm run dev = Start Vite development server
# -- --host = Make server accessible from outside container
CMD ["npm", "run", "dev", "--", "--host"]

# ============================================
# How to Use This Dockerfile
# ============================================
# Build the image:
#   docker build -t my-react-app .
#
# Run the container:
#   docker run -p 5173:5173 my-react-app
#
# Or use docker-compose (recommended):
#   docker-compose up
# ============================================
