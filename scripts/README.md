# Dam Booking Application - Shell Scripts

This directory contains shell scripts to manage the Dam Booking Application services with proper directory handling and port conflict resolution.

## 🚀 Available Scripts

### Core Service Management

#### `start-all.sh`
**Purpose**: Starts both backend and frontend services with proper dependency checking and port management.

**Features**:
- ✅ Checks project structure and dependencies
- ✅ Cleans up existing processes on ports 3000 and 5001
- ✅ Starts backend API server (port 5001)
- ✅ Starts frontend React server (port 3000)
- ✅ Waits for services to be ready before proceeding
- ✅ Provides detailed feedback and error handling

**Usage**:
```bash
./scripts/start-all.sh
```

#### `stop-all.sh`
**Purpose**: Stops all services and cleans up ports thoroughly.

**Features**:
- ✅ Graceful shutdown with SIGTERM
- ✅ Force kill stubborn processes with SIGKILL
- ✅ Cleans up Node.js processes by name
- ✅ Additional cleanup for common development ports
- ✅ Detailed process information before termination

**Usage**:
```bash
./scripts/stop-all.sh
```

#### `restart-all.sh`
**Purpose**: Stops and then starts all services in sequence.

**Usage**:
```bash
./scripts/restart-all.sh
```

### Monitoring & Debugging

#### `status.sh`
**Purpose**: Comprehensive status check for all services and ports.

**Features**:
- ✅ Port availability checking
- ✅ Service health checks via HTTP endpoints
- ✅ Process information display
- ✅ Overall system status summary

**Usage**:
```bash
./scripts/status.sh
```

#### `logs.sh`
**Purpose**: View logs and process information for debugging.

**Features**:
- ✅ Service process information
- ✅ Log file discovery
- ✅ Debugging command suggestions
- ✅ Real-time monitoring tips

**Usage**:
```bash
./scripts/logs.sh
```

### Development Helper

#### `dev-helper.sh`
**Purpose**: Interactive menu interface for common development tasks.

**Features**:
- ✅ Menu-driven interface
- ✅ All service management functions
- ✅ Dependency management (clean & reinstall)
- ✅ Individual service control
- ✅ Health checks
- ✅ Test user creation
- ✅ Browser integration

**Usage**:
```bash
./scripts/dev-helper.sh
```

**Menu Options**:
1. Start all services
2. Stop all services  
3. Restart all services
4. Check service status
5. View logs
6. Clean and reinstall dependencies
7. Run backend only
8. Run frontend only
9. Health check
10. Create test user
11. Open application in browser
q. Quit

## 🔧 Prerequisites

- **Node.js**: Version 16+ installed
- **npm**: Latest version
- **MongoDB Atlas**: Connection configured in backend/.env
- **Ports**: 3000 and 5001 available (scripts will clean them)

## 📁 Project Structure

```
dam_booking/
├── backend/          # Node.js/Express API
│   ├── package.json
│   ├── .env
│   └── src/
├── frontend/         # React TypeScript App
│   ├── package.json
│   └── src/
└── scripts/          # Management Scripts
    ├── start-all.sh
    ├── stop-all.sh
    ├── restart-all.sh
    ├── status.sh
    ├── logs.sh
    └── dev-helper.sh
```

## 🚦 Service Information

### Backend API Server
- **Port**: 5001
- **Health Endpoint**: http://localhost:5001/api/health
- **Technology**: Node.js + Express + MongoDB Atlas
- **Start Command**: `npm run dev` (from backend/ directory)

### Frontend React Server
- **Port**: 3000
- **URL**: http://localhost:3000
- **Technology**: React 18 + TypeScript + Tailwind CSS
- **Start Command**: `npm start` (from frontend/ directory)

## 🔒 Security Features

- **Port Conflict Resolution**: Automatically kills existing processes
- **Environment Validation**: Checks for required .env files
- **Graceful Shutdown**: SIGTERM before SIGKILL
- **Process Tracking**: Shows PID and process information
- **Health Monitoring**: HTTP endpoint checks

## 🐛 Troubleshooting

### Common Issues & Solutions

1. **Port Already in Use**:
   ```bash
   ./scripts/stop-all.sh  # Clean up ports
   ./scripts/start-all.sh # Restart services
   ```

2. **Services Won't Start**:
   ```bash
   ./scripts/status.sh    # Check current status
   ./scripts/logs.sh      # View error logs
   ```

3. **Dependencies Issues**:
   ```bash
   ./scripts/dev-helper.sh
   # Choose option 6: Clean and reinstall dependencies
   ```

4. **Manual Port Check**:
   ```bash
   lsof -i :3000,5001     # Check what's using ports
   ```

5. **Process Investigation**:
   ```bash
   ps aux | grep node     # Find Node.js processes
   ```

### Error Codes

- **Exit Code 0**: Success
- **Exit Code 1**: General error (service startup failure)
- **Exit Code 130**: Interrupted by user (Ctrl+C)
- **Exit Code 254**: npm command not found or failed

## 💡 Best Practices

1. **Always use scripts** instead of manual port killing
2. **Check status** before starting services: `./scripts/status.sh`
3. **Use dev-helper** for interactive development: `./scripts/dev-helper.sh`
4. **Clean shutdown** when switching branches or making major changes
5. **Monitor logs** when debugging: `./scripts/logs.sh`

## 🔄 Typical Development Workflow

```bash
# Start development session
./scripts/start-all.sh

# Check everything is working
./scripts/status.sh

# Make changes to code...

# Restart if needed
./scripts/restart-all.sh

# End development session
./scripts/stop-all.sh
```

## 📋 Quick Commands Reference

```bash
# Start everything
./scripts/start-all.sh

# Stop everything
./scripts/stop-all.sh

# Check status
./scripts/status.sh

# Interactive helper
./scripts/dev-helper.sh

# Emergency port cleanup
lsof -ti :3000,5001 | xargs kill -9
```

---

**Note**: All scripts are designed to work from any directory within the project. They automatically detect the project root and navigate to appropriate directories.