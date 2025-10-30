#!/bin/bash

# Dam Booking App - Service Status Check
# This script checks the status of all services and ports

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}📊 Dam Booking Application Status${NC}"
echo -e "${BLUE}================================${NC}"

# Function to check if port is in use
check_port() {
    local port=$1
    if lsof -ti :$port >/dev/null 2>&1; then
        return 0  # Port is in use
    else
        return 1  # Port is free
    fi
}

# Function to check service health
check_service_health() {
    local url=$1
    local service_name=$2
    
    if curl -s "$url" >/dev/null 2>&1; then
        echo -e "${GREEN}✅ $service_name is responding${NC}"
        return 0
    else
        echo -e "${RED}❌ $service_name is not responding${NC}"
        return 1
    fi
}

# Function to get process info for port
get_port_info() {
    local port=$1
    if check_port $port; then
        local pid=$(lsof -ti :$port | head -1)
        local cmd=$(ps -p $pid -o comm= 2>/dev/null || echo "Unknown")
        echo -e "${GREEN}   PID: $pid, Command: $cmd${NC}"
    fi
}

echo -e "\n${BLUE}🔍 Port Status:${NC}"

# Check Frontend (Port 3000)
echo -e "${YELLOW}Frontend (Port 3000):${NC}"
if check_port 3000; then
    echo -e "${GREEN}✅ Running${NC}"
    get_port_info 3000
else
    echo -e "${RED}❌ Not running${NC}"
fi

# Check Backend (Port 5001)
echo -e "${YELLOW}Backend API (Port 5001):${NC}"
if check_port 5001; then
    echo -e "${GREEN}✅ Running${NC}"
    get_port_info 5001
else
    echo -e "${RED}❌ Not running${NC}"
fi

echo -e "\n${BLUE}🏥 Service Health Checks:${NC}"

# Health check for backend API
echo -e "${YELLOW}Backend API Health:${NC}"
if check_service_health "http://localhost:5001/api/health" "Backend API"; then
    # Try to get detailed health info
    health_info=$(curl -s http://localhost:5001/api/health 2>/dev/null || echo "{}")
    echo -e "${GREEN}   Response: $health_info${NC}"
fi

# Health check for frontend
echo -e "${YELLOW}Frontend Health:${NC}"
check_service_health "http://localhost:3000" "Frontend React App"

echo -e "\n${BLUE}🔍 Node.js Process Overview:${NC}"
echo -e "${YELLOW}Active Node.js processes:${NC}"

# Show Node.js processes
node_processes=$(ps aux | grep -E "(node|npm)" | grep -v grep | head -5)
if [ -n "$node_processes" ]; then
    echo "$node_processes" | while IFS= read -r line; do
        echo -e "${GREEN}   $line${NC}"
    done
else
    echo -e "${RED}❌ No Node.js processes found${NC}"
fi

echo -e "\n${BLUE}📋 Quick Commands:${NC}"
echo -e "${YELLOW}• Start all:   ./scripts/start-all.sh${NC}"
echo -e "${YELLOW}• Stop all:    ./scripts/stop-all.sh${NC}"
echo -e "${YELLOW}• Restart all: ./scripts/restart-all.sh${NC}"
echo -e "${YELLOW}• View logs:   ./scripts/logs.sh${NC}"

# Overall status summary
echo -e "\n${BLUE}📊 Overall Status Summary:${NC}"

frontend_running=false
backend_running=false

if check_port 3000; then
    frontend_running=true
fi

if check_port 5001; then
    backend_running=true
fi

if $frontend_running && $backend_running; then
    echo -e "${GREEN}🎉 All services are running normally!${NC}"
    echo -e "${GREEN}   🌐 Frontend: http://localhost:3000${NC}"
    echo -e "${GREEN}   🔧 Backend:  http://localhost:5001${NC}"
    echo -e "${GREEN}   ❤️  Health:  http://localhost:5001/api/health${NC}"
elif $backend_running && ! $frontend_running; then
    echo -e "${YELLOW}⚠️  Backend is running but Frontend is down${NC}"
    echo -e "${YELLOW}   Run: ./scripts/start-all.sh${NC}"
elif ! $backend_running && $frontend_running; then
    echo -e "${YELLOW}⚠️  Frontend is running but Backend is down${NC}"
    echo -e "${YELLOW}   Run: ./scripts/start-all.sh${NC}"
else
    echo -e "${RED}❌ All services are down${NC}"
    echo -e "${RED}   Run: ./scripts/start-all.sh${NC}"
fi

echo -e "\n${BLUE}================================${NC}"