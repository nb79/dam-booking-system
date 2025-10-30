#!/bin/bash

# Simple start script for Dam Booking Application
# Calls the comprehensive start-all.sh script in the scripts directory

# Get the directory where this script is located
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Call the main start script
exec "$SCRIPT_DIR/scripts/start-all.sh" "$@"