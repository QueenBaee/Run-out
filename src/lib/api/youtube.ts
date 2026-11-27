// Placeholder for YouTube Data API v3 calls

/**
 * Reads the YouTube Data API key from Vite environment variables and logs a warning if missing.
 */
export function getYouTubeApiKey(): string | undefined {
  const apiKey = import.meta.env.VITE_YT_API_KEY?.trim();

  if (!apiKey) {
    console.warn(
      '[Run-OutApp] Missing VITE_YT_API_KEY in .env. Add your YouTube Data API v3 key to enable search and metadata requests.',
    );
    return undefined;
  }

  return apiKey;
}
