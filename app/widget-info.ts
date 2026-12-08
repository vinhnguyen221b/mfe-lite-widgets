// What the widgets say about themselves. VERSION is a teaching label: bump it to see a widgets-only deploy
// reach the shell's page without rebuilding the shell.
export const VERSION = "v2";

// This project's own address: its production domain on Vercel, else the local port.
export const HOME = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "localhost:3002";
