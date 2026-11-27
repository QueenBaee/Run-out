# Run-OutApp

Run-OutApp is a vinyl-record-themed music queue player built with Svelte, TypeScript, and Vite.
It pulls songs, albums, and public playlists from YouTube using the YouTube Data API v3 for search/metadata and the YouTube IFrame Player API for playback, with all state stored locally in the browser (`localStorage`).

## Prerequisites

- **Node.js**: `20.19+` or `22.12+` (includes `npm`)

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create your local environment file from the example template:

   ```bash
   cp .env.example .env
   ```

   *(On Windows PowerShell: `Copy-Item .env.example .env`)*

3. Open `.env` and add your YouTube Data API v3 key:

   ```env
   VITE_YT_API_KEY=your_key_here
   ```

## Commands

- Start the development server:

  ```bash
  npm run dev
  ```

- Build for production:

  ```bash
  npm run build
  ```
