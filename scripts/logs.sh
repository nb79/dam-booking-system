#!/bin/bash

# Dam Booking App - View Logs
# This script shows logs from both backend and frontend services

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Project root directory
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

echo -e "${BLUE}📋 Dam Booking Application Logs${NC}"
echo -e "${BLUE}==============================${NC}"

# Function to check if port is in use
check_port() {
    local port=$1
    if lsof -ti :$port >/dev/null 2>&1; then
        return 0  # Port is in use
    else
        return 1  # Port is free
    fi
}

# Function to show process logs by PID
show_process_logs() {
    local port=$1
    local service_name=$2
    
    echo -e "\n${BLUE}📝 $service_name Logs (Port $port):${NC}"
    
    if check_port $port; then
        local pid=$(lsof -ti :$port | head -1)
        echo -e "${GREEN}   Service PID: $pid${NC}"
        
        # Try to show recent output (this works for some processes)
        if [ -n "$pid" ]; then
            echo -e "${YELLOW}   Process info:${NC}"
            ps -p $pid -o pid,ppid,cmd 2>/dev/null || echo "   Unable to get process info"
            
            # For Node.js processes, we can sometimes check their stdout
            echo -e "${YELLOW}   Recent activity: Check terminal where service was started${NC}"
        fi
    else
        echo -e "${RED}❌ $service_name is not running on port $port${NC}"
    fi
}

# Show Backend logs
show_process_logs 5001 "Backend API"

# Show Frontend logs  
show_process_logs 3000 "Frontend React"

echo -e "\n${BLUE}🔍 System Information:${NC}"

# Show Node.js processes with more detail
echo -e "${YELLOW}Node.js Processes:${NC}"
ps aux | grep -E "(node|npm)" | grep -v grep | head -10 | while IFS= read -r line; do
    echo -e "${GREEN}   $line${NC}"
done

# Check for any error logs in project directory
echo -e "\n${YELLOW}Checking for log files in project...${NC}"
log_files_found=false

for log_pattern in "*.log" "logs/*.log" "**/npm-debug.log*" "**/yarn-error.log"; do
    if find "$PROJECT_ROOT" -name "$log_pattern" -type f 2>/dev/null | head -5; then
        log_files_found=true
    fi
done

if ! $log_files_found; then
    echo -e "${GREEN}   No log files found in project directory${NC}"
fi

echo -e "\n${BLUE}💡 Log Monitoring Tips:${NC}"
echo -e "${YELLOW}• Backend logs: Check the terminal where you ran 'npm run dev' in backend/${NC}"
echo -e "${YELLOW}• Frontend logs: Check the terminal where you ran 'npm start' in frontend/${NC}"
echo -e "${YELLOW}• Browser logs: Open browser DevTools (F12) → Console tab${NC}"
echo -e "${YELLOW}• Network logs: Browser DevTools → Network tab${NC}"

echo -e "\n${BLUE}🔧 Debugging Commands:${NC}"
echo -e "${YELLOW}• Backend health: curl http://localhost:5001/api/health${NC}"
echo -e "${YELLOW}• View processes: ps aux | grep node${NC}"
echo -e "${YELLOW}• Check ports: lsof -i :3000,5001${NC}"
echo -e "${YELLOW}• Kill processes: ./scripts/stop-all.sh${NC}"

echo -e "\n${BLUE}==============================${NC}"

# Offer to tail logs in real-time if services are running
if check_port 5001 || check_port 3000; then
    echo -e "\n${YELLOW}💡 For real-time logs, check the terminal windows where services are running${NC}"
    echo -e "${YELLOW}   Backend: Terminal running 'npm run dev' in backend/ directory${NC}"
    echo -e "${YELLOW}   Frontend: Terminal running 'npm start' in frontend/ directory${NC}"
fi