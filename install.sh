#!/bin/bash

# Simple Data Dashboard - Installation Script
# This script automates the setup process

echo "================================================"
echo "  Simple Data Dashboard - Installation Script  "
echo "================================================"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
echo "Checking prerequisites..."
if ! command -v node &> /dev/null; then
    echo -e "${RED}Error: Node.js is not installed${NC}"
    echo "Please install Node.js 18.x or higher from https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node -v)
echo -e "${GREEN}✓ Node.js ${NODE_VERSION} found${NC}"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}Error: npm is not installed${NC}"
    exit 1
fi

NPM_VERSION=$(npm -v)
echo -e "${GREEN}✓ npm ${NPM_VERSION} found${NC}"
echo ""

# Install dependencies
echo "Installing dependencies..."
echo "This may take a few minutes..."
npm install --legacy-peer-deps

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Dependencies installed successfully${NC}"
else
    echo -e "${RED}✗ Failed to install dependencies${NC}"
    exit 1
fi

echo ""
echo "================================================"
echo -e "${GREEN}Installation Complete!${NC}"
echo "================================================"
echo ""
echo "Next steps:"
echo ""
echo "  1. Start development server:"
echo "     ${YELLOW}npm run dev${NC}"
echo ""
echo "  2. Open your browser to:"
echo "     ${YELLOW}http://localhost:5173${NC}"
echo ""
echo "  3. Build for production:"
echo "     ${YELLOW}npm run build${NC}"
echo ""
echo "  4. Preview production build:"
echo "     ${YELLOW}npm run preview${NC}"
echo ""
echo "For more information, see:"
echo "  - README.md (comprehensive guide)"
echo "  - QUICKSTART.md (fast setup)"
echo "  - DEVELOPMENT.md (technical details)"
echo ""
echo "Happy coding! 🚀"
