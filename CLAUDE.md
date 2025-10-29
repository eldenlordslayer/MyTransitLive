# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

MyTransitLive is a React Native mobile application built with Expo for tracking real-time transit information in Kuala Lumpur, Malaysia. The app focuses on MRT (Mass Rapid Transit), LRT (Light Rail Transit), and Monorail lines operated by RapidKL.

## Development Commands

### Starting the App
```bash
npm start          # Start Expo development server
npm run android    # Start on Android emulator/device
npm run ios        # Start on iOS simulator/device
npm run web        # Start web version
npm run clear      # Clear cache and start fresh
```

### Installation
```bash
npm install        # Install dependencies
npx expo install   # Install Expo-managed dependencies
```

## Architecture Overview

### State Management
The app uses **Zustand** for global state management (src/store/useStore.js). All state including user location, nearby stations, arrivals, favorites, service alerts, and theme is centralized here. The store follows a flat structure with setter functions for each piece of state.

### Navigation Structure
The app uses React Navigation with a **bottom tab navigator** (src/navigation/AppNavigator.js) containing four main screens:
- Home: Main dashboard with nearby stations and service alerts
- Map: Interactive transit map view with station markers
- Schedule: Station schedules and timetables
- Profile: User settings and favorites

### Data Flow Architecture
The app is designed with a **dual-mode data system**:
1. **Mock Mode** (default): Uses mockTransitApi.js with realistic fake data for development
2. **Production Mode**: Placeholder for real API integration via transitApi.js

The `USE_MOCK_DATA` flag in .env controls which mode is active. All API calls go through transitApi.js, which switches between mock and real implementations.

### Transit Data Structure
Transit lines are defined in src/constants/transportLines.js with metadata including:
- Line codes (e.g., MRT_KJ, LRT_AG, MONO_KL)
- Colors for UI display
- Operators and service types
- Status enums (ON_TIME, DELAYED, CANCELLED, MAINTENANCE)
- Alert types and severity levels

### Key Services
- **locationService.js**: Handles Expo Location API for user positioning and permissions
- **transitApi.js**: Main API facade that routes to mock or real data
- **mockTransitApi.js**: Comprehensive mock data including stations, arrivals, alerts, and route planning
- **supabase.js**: Supabase client for backend (configured but minimal usage currently)

### Environment Configuration
The app uses `react-native-dotenv` via babel.config.js to load environment variables from .env:
- `SUPABASE_URL` and `SUPABASE_ANON_KEY`: Backend authentication
- `GOOGLE_MAPS_API_KEY`: For Android maps (configured in app.json)
- `USE_MOCK_DATA`: Toggle between mock and real data

## Project Structure

```
src/
├── constants/       # Static data (colors, transport lines, enums)
├── lib/            # Third-party client setup (Supabase)
├── navigation/     # React Navigation configuration
├── screens/        # Main app screens (Home, Map, Schedule, Profile)
├── services/       # API and device services (location, transit data)
├── store/          # Zustand global state
└── utils/          # Helper functions (time, distance calculations)

components/         # Reusable UI components (mostly Expo boilerplate)
```

## Important Implementation Notes

### Location Permissions
The app requires location permissions configured in app.json for both iOS and Android. Location services are initialized in screens that need user positioning (HomeScreen, MapScreen).

### Maps Platform Differences
- **Android**: Uses react-native-maps with Google Maps (requires API key in app.json)
- **iOS**: Uses react-native-maps with Apple Maps (no API key needed)
- **Web**: Uses react-native-web-maps as a polyfill

### TypeScript/JavaScript Mix
The codebase is primarily JavaScript with TypeScript enabled. The tsconfig.json is configured but most implementation files use .js extensions. New features can use either .js or .tsx/.ts.

### Transit Line Color Scheme
Each transit line has a specific brand color defined in src/constants/colors.js. These should be used consistently across the UI for line indicators, badges, and station markers.

## Testing Real API Integration

To switch from mock to real data:
1. Set `USE_MOCK_DATA=false` in .env
2. Implement the actual API endpoints in transitApi.js
3. The mockTransitApi.js provides the expected data structure for reference


## MCP TOOLS
- **Context 7 MCP** - Use to fetch updated documentation for libraries and frameworks related to the projects
- **Context 7 MCP** - Use to check visual changes in the frontend with a real mobile when UI modification