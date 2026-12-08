# MFE Lite widgets

A small Next.js project that serves two **remote components** to the [MFE Lite](https://github.com/vinhnguyen221b/mfe-lite) shell from **another domain**.

- Lives in its own repository and its own Vercel project, on its own domain: <https://mfe-lite-widgets.vercel.app>.
- Not part of the MFE Lite microfrontends group: no `microfrontends.json`, no asset prefix, no shared routing.
- Embedded by absolute URL on the shell's page <https://mfe-lite-shell.vercel.app/cross-origin>.

It answers one question: can a host page on one domain load remote components built and deployed on another domain?

## What it serves

| Path | Kind | What it shows |
| --- | --- | --- |
| `/components/hello` | Server Component | HTML only. The shell's server fetches it while rendering its own page. |
| `/components/counter` | Client Component | A button that works only after this project's JavaScript has loaded in the shell's page. It shows where the code came from and the origin it runs on. |

Both pages wrap their content in `ExposeRemoteComponent` from [`remote-components`](https://www.npmjs.com/package/remote-components), and `next.config.ts` wraps the config in `withRemoteComponentsConfig`.

## How the domain line is crossed

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Shell (mfe-lite-shell.vercel.app)
  participant W as Widgets (mfe-lite-widgets.vercel.app)
  B->>S: GET /cross-origin
  S->>W: GET /components/hello, /components/counter (server to server)
  W-->>S: HTML
  S-->>B: page with both widgets in it
  B->>W: fetch /_next/static/... (Origin: shell)
  W-->>B: JavaScript + Access-Control-Allow-Origin: shell
  Note over B: the counter hydrates inside the shell's page
```

1. **Server to server.** The shell fetches the components' HTML while it renders. CORS plays no part here.
2. **Browser to widgets.** The library loads the counter's JavaScript chunks with `fetch()`, so those responses need CORS headers naming the shell's origin.

## CORS

`proxy.ts` (Next.js 16 middleware) wraps `withExposeRemoteComponents` from `remote-components/remote/middleware`:

- It runs for `/components/*` and `/_next/static/*`. The static chunks need CORS too, because the browser fetches them from the shell's page.
- Only `https://mfe-lite-shell.vercel.app` is allowed. Without an `origin` option the library allows every origin (`*`). `REMOTE_COMPONENTS_ALLOWED_ORIGINS` (comma-separated) overrides the list.
- It answers preflight requests and sets `frame-ancestors 'none'`.
- `Access-Control-Allow-Origin` always names the shell. For an origin it does not allow, the library sends no such header, and Vercel then serves static files and prerendered pages with `Access-Control-Allow-Origin: *`, so every site could read the chunks. Naming the shell keeps other sites out: the browser compares the header with its own origin and blocks the read.
- It always sends `Vary: Origin`. The library adds `Vary: Origin` only together with its CORS headers. Without it, a chunk first fetched with no `Origin` header (this project's own pages, say) stays in the browser cache with headers meant for no one. Chunks are immutable, so the shell's later CORS fetch of the same URL reuses that copy. This happens whenever the shell and the widgets share a browser cache, as same-site origins do (two ports on `localhost`, or `www.example.com` and `widgets.example.com`).

CORS decides which sites' pages may read these files in a browser. It does not hide them: the chunks are public, and anyone can download them with `curl`.

## Run it locally

Next to an MFE Lite checkout:

```bash
pnpm install
pnpm build
REMOTE_COMPONENTS_ALLOWED_ORIGINS=http://localhost:3100 pnpm start   # port 3002
```

Then in `mfe-lite`, after `pnpm build`:

```bash
cd apps/shell && WIDGETS_ORIGIN=http://localhost:3002 pnpm exec next start -p 3100
```

Open <http://localhost:3100/cross-origin>. Two ports on `localhost` are two origins, so the browser goes through the same CORS checks as in production.

## Status

`remote-components` describes itself as work in progress and not yet ready for production use. This project is a research demo.

## License

MIT
