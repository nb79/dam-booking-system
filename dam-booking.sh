#!/bin/bash

# Dam Booking Application - Main Entry Point
# Quick access to all project management functions

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Project root directory
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Check if scripts directory exists
if [ ! -d "$PROJECT_ROOT/scripts" ]; then
    echo -e "${RED}❌ Scripts directory not found: $PROJECT_ROOT/scripts${NC}"
    exit 1
fi

# Parse command line arguments
case "${1:-help}" in
    "start"|"up")
        echo -e "${GREEN}🚀 Starting Dam Booking Application...${NC}"
        "$PROJECT_ROOT/scripts/start-all.sh"
        ;;
    "stop"|"down")
        echo -e "${YELLOW}🛑 Stopping Dam Booking Application...${NC}"
        "$PROJECT_ROOT/scripts/stop-all.sh"
        ;;
    "restart"|"reboot")
        echo -e "${BLUE}🔄 Restarting Dam Booking Application...${NC}"
        "$PROJECT_ROOT/scripts/restart-all.sh"
        ;;
    "status"|"ps")
        "$PROJECT_ROOT/scripts/status.sh"
        ;;
    "logs"|"log")
        "$PROJECT_ROOT/scripts/logs.sh"
        ;;
    "dev"|"menu")
        "$PROJECT_ROOT/scripts/dev-helper.sh"
        ;;
    "help"|"-h"|"--help")
        echo -e "${BLUE}🚢 Dam Booking Application Management${NC}"
        echo -e "${BLUE}=====================================${NC}"
        echo ""
        echo -e "${CYAN}Usage: ./dam-booking.sh [command]${NC}"
        echo ""
        echo -e "${GREEN}Commands:${NC}"
        echo -e "${YELLOW}  start, up      ${NC}Start all services"
        echo -e "${YELLOW}  stop, down     ${NC}Stop all services"
        echo -e "${YELLOW}  restart, reboot${NC}Restart all services"
        echo -e "${YELLOW}  status, ps     ${NC}Check service status"
        echo -e "${YELLOW}  logs, log      ${NC}View service logs"
        echo -e "${YELLOW}  dev, menu      ${NC}Interactive development helper"
        echo -e "${YELLOW}  help, -h       ${NC}Show this help message"
        echo ""
        echo -e "${GREEN}Examples:${NC}"
        echo -e "${CYAN}  ./dam-booking.sh start     ${NC}# Start the application"
        echo -e "${CYAN}  ./dam-booking.sh status    ${NC}# Check if services are running"
        echo -e "${CYAN}  ./dam-booking.sh dev       ${NC}# Open interactive menu"
        echo -e "${CYAN}  ./dam-booking.sh stop      ${NC}# Stop the application"
        echo ""
        echo -e "${GREEN}Service URLs:${NC}"
        echo -e "${CYAN}  Frontend:  http://localhost:3000${NC}"
        echo -e "${CYAN}  Backend:   http://localhost:5001${NC}"
        echo -e "${CYAN}  Health:    http://localhost:5001/api/health${NC}"
        echo ""
        ;;
    *)
        echo -e "${RED}❌ Unknown command: $1${NC}"
        echo -e "${YELLOW}💡 Use './dam-booking.sh help' for available commands${NC}"
        exit 1
        ;;
esac