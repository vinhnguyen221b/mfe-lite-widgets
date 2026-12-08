// Widgets proxy (Next.js 16 "proxy" = middleware). The shell's page lives on another origin, and the browser
// fetches this project's component HTML and JavaScript chunks with fetch(), so every one of those responses needs
// CORS headers naming the shell's origin. withExposeRemoteComponents adds them, answers preflight requests and
// sets frame-ancestors 'none'.
import type { NextRequest } from "next/server";
import { withExposeRemoteComponents } from "remote-components/remote/middleware";

// Only the shell may embed these components. REMOTE_COMPONENTS_ALLOWED_ORIGINS (comma-separated) overrides this,
// e.g. http://localhost:3100 for a local run.
const SHELL_ORIGIN = "https://mfe-lite-shell.vercel.app";

const expose = withExposeRemoteComponents(undefined, { cors: { origin: SHELL_ORIGIN } });

export async function proxy(request: NextRequest) {
  const response = await expose(request);
  // The library sends Vary: Origin only with its CORS headers. Without it, a chunk fetched with no Origin (this
  // project's own page, say) is cached with no CORS headers, and since chunks are immutable the shell's later CORS
  // fetch of the same URL reuses that copy and fails. That happens whenever both pages share a cache, as same-site
  // origins do (localhost:3002 and localhost:3100, or www.example.com and widgets.example.com).
  const vary = response.headers.get("vary") ?? "";
  if (!/(^|,)\s*origin\s*(,|$)/i.test(vary)) response.headers.append("Vary", "Origin");
  return response;
}

export const config = {
  matcher: ["/components/:path*", "/_next/static/:path*"],
};
