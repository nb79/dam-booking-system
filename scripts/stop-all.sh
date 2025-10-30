#!/bin/bash

# Dam Booking App - Stop All Services
# This script stops both backend and frontend services and cleans up ports

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🛑 Stopping Dam Booking Application...${NC}"

# Function to check if port is in use
check_port() {
    local port=$1
    if lsof -ti :$port >/dev/null 2>&1; then
        return 0  # Port is in use
    else
        return 1  # Port is free
    fi
}

# Function to kill processes on a port with detailed feedback
kill_port_detailed() {
    local port=$1
    local service_name=$2
    
    echo -e "\n${YELLOW}🔍 Checking $service_name on port $port...${NC}"
    
    if check_port $port; then
        echo -e "${YELLOW}⚠️  Found processes running on port $port for $service_name${NC}"
        
        # Show processes before killing
        echo -e "${BLUE}📋 Processes on port $port:${NC}"
        lsof -ti :$port | while read pid; do
            if ps -p $pid > /dev/null 2>&1; then
                echo -e "${YELLOW}   PID: $pid - $(ps -p $pid -o comm= 2>/dev/null || echo 'Unknown process')${NC}"
            fi
        done
        
        echo -e "${YELLOW}🔪 Killing processes on port $port...${NC}"
        lsof -ti :$port | xargs kill -TERM 2>/dev/null || echo "No processes to terminate gracefully"
        
        # Wait a moment for graceful shutdown
        sleep 3
        
        # Force kill if still running
        if check_port $port; then
            echo -e "${YELLOW}🔨 Force killing stubborn processes on port $port...${NC}"
            lsof -ti :$port | xargs kill -9 2>/dev/null || echo "No processes to force kill"
            sleep 2
        fi
        
        # Final check
        if check_port $port; then
            echo -e "${RED}❌ Failed to completely free port $port for $service_name${NC}"
            echo -e "${YELLOW}💡 You may need to manually kill processes or restart your terminal${NC}"
        else
            echo -e "${GREEN}✅ Successfully stopped $service_name (port $port freed)${NC}"
        fi
    else
        echo -e "${GREEN}✅ No processes running on port $port for $service_name${NC}"
    fi
}

# Function to kill Node.js processes by name
kill_node_processes() {
    echo -e "\n${YELLOW}🔍 Looking for Node.js processes related to Dam Booking...${NC}"
    
    # Kill any node processes that might be running our app
    local killed_any=false
    
    # Look for node processes with our project paths
    pgrep -f "node.*dam_booking" | while read pid; do
        if ps -p $pid > /dev/null 2>&1; then
            echo -e "${YELLOW}🔪 Killing Node.js process: PID $pid${NC}"
            kill -TERM $pid 2>/dev/null || kill -9 $pid 2>/dev/null || true
            killed_any=true
        fi
    done
    
    # Look for npm/node processes
    pgrep -f "npm.*start" | while read pid; do
        if ps -p $pid > /dev/null 2>&1; then
            echo -e "${YELLOW}🔪 Killing npm start process: PID $pid${NC}"
            kill -TERM $pid 2>/dev/null || kill -9 $pid 2>/dev/null || true
            killed_any=true
        fi
    done
    
    # Wait for processes to die
    sleep 2
    
    if ! $killed_any; then
        echo -e "${GREEN}✅ No additional Node.js processes found${NC}"
    fi
}

# Stop services by port
echo -e "${BLUE}🛑 Stopping services by port...${NC}"
kill_port_detailed 3000 "Frontend React Server"
kill_port_detailed 5001 "Backend API Server"

# Kill additional Node.js processes
kill_node_processes

# Additional cleanup for common development ports
echo -e "\n${BLUE}🧹 Additional port cleanup...${NC}"
for port in 5000 8000 8080 9000; do
    if check_port $port; then
        echo -e "${YELLOW}⚠️  Found unexpected process on port $port, cleaning up...${NC}"
        lsof -ti :$port | xargs kill -9 2>/dev/null || true
        sleep 1
        if ! check_port $port; then
            echo -e "${GREEN}✅ Cleaned up port $port${NC}"
        fi
    fi
done

# Final verification
echo -e "\n${BLUE}🔍 Final verification...${NC}"

all_clean=true

if check_port 3000; then
    echo -e "${RED}❌ Port 3000 still in use${NC}"
    all_clean=false
fi

if check_port 5001; then
    echo -e "${RED}❌ Port 5001 still in use${NC}"
    all_clean=false
fi

if $all_clean; then
    echo -e "\n${GREEN}🎉 All services stopped successfully!${NC}"
    echo -e "${GREEN}✅ Port 3000 (Frontend): Free${NC}"
    echo -e "${GREEN}✅ Port 5001 (Backend):  Free${NC}"
    
    echo -e "\n${BLUE}💡 Next Steps:${NC}"
    echo -e "${YELLOW}• Use './scripts/start-all.sh' to start all services${NC}"
    echo -e "${YELLOW}• Use './scripts/restart-all.sh' to restart all services${NC}"
    echo -e "${YELLOW}• Check './scripts/status.sh' to verify service status${NC}"
    
else
    echo -e "\n${YELLOW}⚠️  Some ports may still be in use. Check manually if needed:${NC}"
    echo -e "${YELLOW}• lsof -ti :3000 - Check frontend port${NC}"
    echo -e "${YELLOW}• lsof -ti :5001 - Check backend port${NC}"
    echo -e "${YELLOW}• ps aux | grep node - Check Node.js processes${NC}"
fi

echo -e "\n${GREEN}🛑 Stop script completed!${NC}"