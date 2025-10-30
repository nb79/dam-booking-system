#!/bin/bash

# Dam Booking App - Restart All Services
# This script stops and then starts both backend and frontend services

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Project root directory
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

echo -e "${BLUE}🔄 Restarting Dam Booking Application...${NC}"

# Stop all services first
echo -e "\n${BLUE}🛑 Step 1: Stopping all services...${NC}"
"$PROJECT_ROOT/scripts/stop-all.sh"

# Wait a moment for cleanup
echo -e "\n${YELLOW}⏳ Waiting for cleanup to complete...${NC}"
sleep 3

# Start all services
echo -e "\n${BLUE}🚀 Step 2: Starting all services...${NC}"
"$PROJECT_ROOT/scripts/start-all.sh"

echo -e "\n${GREEN}🎉 Restart completed successfully!${NC}"