#!/bin/bash

# Dam Booking App - Development Helper
# This script provides a menu interface for common development tasks

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Project root directory
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

clear
echo -e "${BLUE}🚢 Dam Booking Application - Development Helper${NC}"
echo -e "${BLUE}===============================================${NC}"
echo -e "${CYAN}Project: $PROJECT_ROOT${NC}"
echo ""

# Function to show menu
show_menu() {
    echo -e "${YELLOW}Available Commands:${NC}"
    echo -e "${GREEN} 1) ${NC}Start all services"
    echo -e "${GREEN} 2) ${NC}Stop all services"
    echo -e "${GREEN} 3) ${NC}Restart all services"
    echo -e "${GREEN} 4) ${NC}Check service status"
    echo -e "${GREEN} 5) ${NC}View logs"
    echo -e "${GREEN} 6) ${NC}Clean and reinstall dependencies"
    echo -e "${GREEN} 7) ${NC}Run backend only"
    echo -e "${GREEN} 8) ${NC}Run frontend only"
    echo -e "${GREEN} 9) ${NC}Health check"
    echo -e "${GREEN}10) ${NC}Create test user"
    echo -e "${GREEN}11) ${NC}Open application in browser"
    echo -e "${RED} q) ${NC}Quit"
    echo ""
    echo -e "${CYAN}Enter your choice:${NC} "
}

# Function to wait for user input
wait_for_input() {
    echo ""
    echo -e "${YELLOW}Press Enter to continue...${NC}"
    read
}

# Function to check if port is in use
check_port() {
    local port=$1
    if lsof -ti :$port >/dev/null 2>&1; then
        return 0
    else
        return 1
    fi
}

while true; do
    show_menu
    read -r choice
    
    case $choice in
        1)
            echo -e "${BLUE}🚀 Starting all services...${NC}"
            "$PROJECT_ROOT/scripts/start-all.sh"
            wait_for_input
            ;;
        2)
            echo -e "${BLUE}🛑 Stopping all services...${NC}"
            "$PROJECT_ROOT/scripts/stop-all.sh"
            wait_for_input
            ;;
        3)
            echo -e "${BLUE}🔄 Restarting all services...${NC}"
            "$PROJECT_ROOT/scripts/restart-all.sh"
            wait_for_input
            ;;
        4)
            echo -e "${BLUE}📊 Checking service status...${NC}"
            "$PROJECT_ROOT/scripts/status.sh"
            wait_for_input
            ;;
        5)
            echo -e "${BLUE}📋 Viewing logs...${NC}"
            "$PROJECT_ROOT/scripts/logs.sh"
            wait_for_input
            ;;
        6)
            echo -e "${BLUE}🧹 Cleaning and reinstalling dependencies...${NC}"
            echo -e "${YELLOW}Stopping services first...${NC}"
            "$PROJECT_ROOT/scripts/stop-all.sh"
            
            echo -e "${YELLOW}Cleaning backend...${NC}"
            cd "$PROJECT_ROOT/backend"
            rm -rf node_modules package-lock.json
            npm install
            
            echo -e "${YELLOW}Cleaning frontend...${NC}"
            cd "$PROJECT_ROOT/frontend"
            rm -rf node_modules package-lock.json
            npm install
            
            echo -e "${GREEN}✅ Dependencies reinstalled${NC}"
            wait_for_input
            ;;
        7)
            echo -e "${BLUE}🔧 Starting backend only...${NC}"
            if check_port 5001; then
                echo -e "${YELLOW}Stopping existing backend...${NC}"
                lsof -ti :5001 | xargs kill -9 2>/dev/null || true
            fi
            cd "$PROJECT_ROOT/backend"
            npm run dev &
            echo -e "${GREEN}✅ Backend started on port 5001${NC}"
            wait_for_input
            ;;
        8)
            echo -e "${BLUE}🌐 Starting frontend only...${NC}"
            if check_port 3000; then
                echo -e "${YELLOW}Stopping existing frontend...${NC}"
                lsof -ti :3000 | xargs kill -9 2>/dev/null || true
            fi
            cd "$PROJECT_ROOT/frontend"
            npm start &
            echo -e "${GREEN}✅ Frontend started on port 3000${NC}"
            wait_for_input
            ;;
        9)
            echo -e "${BLUE}🏥 Running health check...${NC}"
            
            echo -e "${YELLOW}Backend health:${NC}"
            if curl -s http://localhost:5001/api/health | python3 -m json.tool 2>/dev/null; then
                echo -e "${GREEN}✅ Backend healthy${NC}"
            else
                echo -e "${RED}❌ Backend not responding${NC}"
            fi
            
            echo -e "${YELLOW}Frontend health:${NC}"
            if curl -s http://localhost:3000 >/dev/null 2>&1; then
                echo -e "${GREEN}✅ Frontend accessible${NC}"
            else
                echo -e "${RED}❌ Frontend not accessible${NC}"
            fi
            
            wait_for_input
            ;;
        10)
            echo -e "${BLUE}👤 Creating test user...${NC}"
            cd "$PROJECT_ROOT/backend"
            
            echo -e "${YELLOW}Available user creation options:${NC}"
            echo -e "${GREEN}1) Admin user${NC}"
            echo -e "${GREEN}2) Regular user${NC}"
            echo -e "${CYAN}Choose (1 or 2):${NC} "
            read -r user_type
            
            if [ "$user_type" = "1" ]; then
                curl -X POST http://localhost:5001/api/auth/register \
                -H "Content-Type: application/json" \
                -d '{"firstName": "Admin", "lastName": "User", "email": "admin@dambook.com", "password": "AdminPass123", "phone": "+1-555-0101", "role": "admin"}' | python3 -m json.tool
            elif [ "$user_type" = "2" ]; then
                curl -X POST http://localhost:5001/api/auth/register \
                -H "Content-Type: application/json" \
                -d '{"firstName": "John", "lastName": "Doe", "email": "john.doe@example.com", "password": "Password123!", "phone": "+1-555-0102", "role": "user"}' | python3 -m json.tool
            else
                echo -e "${RED}Invalid choice${NC}"
            fi
            
            wait_for_input
            ;;
        11)
            echo -e "${BLUE}🌐 Opening application in browser...${NC}"
            if check_port 3000; then
                open http://localhost:3000
                echo -e "${GREEN}✅ Browser opened to http://localhost:3000${NC}"
            else
                echo -e "${RED}❌ Frontend not running. Start services first.${NC}"
            fi
            wait_for_input
            ;;
        q|Q)
            echo -e "${GREEN}👋 Goodbye!${NC}"
            exit 0
            ;;
        *)
            echo -e "${RED}❌ Invalid choice. Please try again.${NC}"
            wait_for_input
            ;;
    esac
    
    clear
    echo -e "${BLUE}🚢 Dam Booking Application - Development Helper${NC}"
    echo -e "${BLUE}===============================================${NC}"
    echo -e "${CYAN}Project: $PROJECT_ROOT${NC}"
    echo ""
done