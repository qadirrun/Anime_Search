# Anime Search App

A modern, feature-rich anime search application built with React 18+, TypeScript, Redux, and Material-UI.

## Features

- 🔍 **Instant Search**: Debounced search with 250ms delay for optimal performance
- ⚡ **Request Cancellation**: Automatically cancels previous API requests when typing
- 📄 **Server-Side Pagination**: Browse through search results with smooth pagination
- 📱 **Responsive Design**: Beautiful UI that works on all devices
- 🎨 **Material-UI**: Modern and polished user interface
- 🔄 **Redux State Management**: Centralized state management with Redux Toolkit
- 🚀 **SPA Navigation**: Seamless page transitions with React Router
- 📊 **Detailed Information**: Comprehensive anime details including scores, genres, studios, and more

## Tech Stack

- **React 18+**: Modern React with hooks
- **TypeScript**: Type-safe code
- **Redux Toolkit**: State management
- **React Router DOM**: Client-side routing
- **Material-UI**: UI component library
- **Axios**: HTTP client
- **Vite**: Fast build tool
- **Jikan API**: MyAnimeList public API

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
anime-search-app/
├── src/
│   ├── components/       # Reusable components
│   ├── pages/           # Page components
│   │   ├── SearchPage.tsx    # Search and results page
│   │   └── DetailPage.tsx    # Anime detail page
│   ├── store/           # Redux store and slices
│   │   ├── store.ts          # Store configuration
│   │   ├── animeSlice.ts     # Anime state slice
│   │   └── hooks.ts          # Typed Redux hooks
│   ├── services/        # API services
│   │   └── api.ts            # Jikan API client
│   ├── types/           # TypeScript types
│   │   └── anime.ts          # Anime type definitions
│   ├── hooks/           # Custom React hooks
│   │   └── useDebounce.ts    # Debounce hook
│   ├── App.tsx          # Main app component
│   └── main.tsx         # Entry point
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Key Features Implementation

### Instant Search with Debouncing

The app implements a custom `useDebounce` hook that delays API calls by 250ms, reducing unnecessary requests while typing.

### Request Cancellation

Uses Axios cancel tokens to automatically cancel in-progress requests when a new search is initiated, ensuring only the most recent request completes.

### Redux State Management

Centralized state management with Redux Toolkit, managing:
- Search results
- Selected anime details
- Loading states
- Pagination information
- Error handling

### Server-Side Pagination

Implements pagination using the Jikan API's built-in pagination, allowing users to browse through multiple pages of results.

## API Information

This app uses the [Jikan API](https://jikan.moe/), which is a free and open-source REST API for MyAnimeList. No authentication is required.

**API Rate Limits:**
- 3 requests per second
- 60 requests per minute

The app handles rate limiting gracefully with debouncing and request cancellation.

## License

MIT

