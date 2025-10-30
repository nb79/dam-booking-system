#!/bin/bash

# Dam Booking App - Start All Services
# This script starts both backend and frontend services with proper port management

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Project root directory
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BACKEND_DIR="$PROJECT_ROOT/backend"
FRONTEND_DIR="$PROJECT_ROOT/frontend"

echo -e "${BLUE}🚀 Starting Dam Booking Application...${NC}"
echo -e "${BLUE}Project root: $PROJECT_ROOT${NC}"

# Function to check if port is in use
check_port() {
    local port=$1
    if lsof -ti :$port >/dev/null 2>&1; then
        return 0  # Port is in use
    else
        return 1  # Port is free
    fi
}

# Function to kill processes on a port
kill_port() {
    local port=$1
    local service_name=$2
    
    if check_port $port; then
        echo -e "${YELLOW}⚠️  Port $port is in use. Killing existing processes for $service_name...${NC}"
        lsof -ti :$port | xargs kill -9 2>/dev/null || echo "No processes to kill on port $port"
        sleep 2
        
        if check_port $port; then
            echo -e "${RED}❌ Failed to free port $port. Please check manually.${NC}"
            exit 1
        else
            echo -e "${GREEN}✅ Port $port is now free${NC}"
        fi
    else
        echo -e "${GREEN}✅ Port $port is already free${NC}"
    fi
}

# Function to check if directory exists
check_directory() {
    local dir=$1
    local name=$2
    
    if [ ! -d "$dir" ]; then
        echo -e "${RED}❌ $name directory not found: $dir${NC}"
        exit 1
    fi
    echo -e "${GREEN}✅ $name directory found${NC}"
}

# Function to check if package.json exists
check_package_json() {
    local dir=$1
    local name=$2
    
    if [ ! -f "$dir/package.json" ]; then
        echo -e "${RED}❌ package.json not found in $name directory: $dir${NC}"
        exit 1
    fi
    echo -e "${GREEN}✅ package.json found in $name directory${NC}"
}

# Function to wait for service to be ready
wait_for_service() {
    local port=$1
    local service_name=$2
    local max_attempts=30
    local attempt=1
    
    echo -e "${YELLOW}⏳ Waiting for $service_name to start on port $port...${NC}"
    
    while [ $attempt -le $max_attempts ]; do
        if check_port $port; then
            echo -e "${GREEN}✅ $service_name is ready on port $port${NC}"
            return 0
        fi
        
        echo -e "${YELLOW}   Attempt $attempt/$max_attempts - waiting for $service_name...${NC}"
        sleep 2
        attempt=$((attempt + 1))
    done
    
    echo -e "${RED}❌ $service_name failed to start on port $port after $max_attempts attempts${NC}"
    return 1
}

echo -e "\n${BLUE}🔍 Checking project structure...${NC}"

# Check directories exist
check_directory "$BACKEND_DIR" "Backend"
check_directory "$FRONTEND_DIR" "Frontend"

# Check package.json files exist
check_package_json "$BACKEND_DIR" "Backend"
check_package_json "$FRONTEND_DIR" "Frontend"

echo -e "\n${BLUE}🧹 Cleaning up existing services...${NC}"

# Clean up ports
kill_port 5001 "Backend API"
kill_port 3000 "Frontend React"

echo -e "\n${BLUE}🔧 Starting Backend API Server...${NC}"

# Start backend
cd "$BACKEND_DIR"
echo -e "${YELLOW}📁 Changed to backend directory: $(pwd)${NC}"

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo -e "${RED}❌ .env file not found in backend directory${NC}"
    echo -e "${YELLOW}💡 Please ensure .env file exists with required environment variables${NC}"
    exit 1
fi

echo -e "${YELLOW}🔧 Installing backend dependencies...${NC}"
npm install --silent

echo -e "${YELLOW}🚀 Starting backend server...${NC}"
npm run dev &
BACKEND_PID=$!

# Wait for backend to be ready
if wait_for_service 5001 "Backend API"; then
    echo -e "${GREEN}✅ Backend API server started successfully (PID: $BACKEND_PID)${NC}"
else
    echo -e "${RED}❌ Backend API server failed to start${NC}"
    exit 1
fi

echo -e "\n${BLUE}🌐 Starting Frontend React Server...${NC}"

# Start frontend
cd "$FRONTEND_DIR"
echo -e "${YELLOW}📁 Changed to frontend directory: $(pwd)${NC}"

echo -e "${YELLOW}🔧 Installing frontend dependencies...${NC}"
npm install --silent

echo -e "${YELLOW}🚀 Starting frontend server...${NC}"
npm start &
FRONTEND_PID=$!

# Wait for frontend to be ready
if wait_for_service 3000 "Frontend React"; then
    echo -e "${GREEN}✅ Frontend React server started successfully (PID: $FRONTEND_PID)${NC}"
else
    echo -e "${RED}❌ Frontend React server failed to start${NC}"
    # Kill backend if frontend fails
    kill $BACKEND_PID 2>/dev/null || true
    exit 1
fi

echo -e "\n${GREEN}🎉 All services started successfully!${NC}"
echo -e "\n${BLUE}📊 Service Status:${NC}"
echo -e "${GREEN}✅ Backend API:     http://localhost:5001${NC}"
echo -e "${GREEN}✅ Frontend App:    http://localhost:3000${NC}"
echo -e "${GREEN}✅ Health Check:    http://localhost:5001/api/health${NC}"

echo -e "\n${BLUE}🔧 Process Information:${NC}"
echo -e "${YELLOW}Backend PID:  $BACKEND_PID${NC}"
echo -e "${YELLOW}Frontend PID: $FRONTEND_PID${NC}"

echo -e "\n${BLUE}💡 Usage Tips:${NC}"
echo -e "${YELLOW}• Open http://localhost:3000 in your browser${NC}"
echo -e "${YELLOW}• Use './scripts/stop-all.sh' to stop all services${NC}"
echo -e "${YELLOW}• Use './scripts/restart-all.sh' to restart all services${NC}"
echo -e "${YELLOW}• Check logs with './scripts/logs.sh'${NC}"

echo -e "\n${GREEN}🚀 Dam Booking Application is ready!${NC}"