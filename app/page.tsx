import Link from "next/link";
import { HOME, VERSION } from "@/app/widget-info";

// This project's own home page. It is not part of the MFE Lite site: it only serves components to it.
export default function Home() {
  return (
    <>
      <p className="muted small">MFE Lite · cross-origin remote</p>
      <h1>MFE Lite widgets</h1>
      <p>
        A separate project, in its own repository, on its own domain (<code>{HOME}</code>). It is not in the MFE Lite
        microfrontends group. It serves two remote components, and the MFE Lite shell embeds them on its{" "}
        <code>/cross-origin</code> page by absolute URL.
      </p>
      <ul>
        <li>
          <Link href="/components/hello">
            <code>/components/hello</code>
          </Link>{" "}
          — a Server Component
        </li>
        <li>
          <Link href="/components/counter">
            <code>/components/counter</code>
          </Link>{" "}
          — a Client Component
        </li>
      </ul>
      <p>
        This project&apos;s CORS headers always name the shell&apos;s origin, so only the shell can load its JavaScript
        into a page. See it embedded at{" "}
        <a href="https://mfe-lite-shell.vercel.app/cross-origin">mfe-lite-shell.vercel.app/cross-origin</a>.
      </p>
      <p className="muted small">Widgets {VERSION}</p>
    </>
  );
}
