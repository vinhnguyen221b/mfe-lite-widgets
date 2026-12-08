import { ExposeRemoteComponent } from "remote-components/remote/nextjs/app";
import { HOME, VERSION } from "@/app/widget-info";
import { Counter } from "./counter";

// A remote Client Component: its JavaScript is built here and hydrates inside a shell page on another domain.
// The browser fetches those chunks from this project, which is why they need CORS headers (see proxy.ts).
export default function CounterRemote() {
  return (
    <ExposeRemoteComponent>
      <section className="widget" data-remote="counter" data-version={VERSION}>
        <div className="widget-head">
          <h2>Counter</h2>
          <span className="from">served by: widgets</span>
        </div>
        <p className="muted small">The button works only once this project&apos;s JavaScript has loaded and hydrated.</p>
        <Counter codeFrom={HOME} />
      </section>
    </ExposeRemoteComponent>
  );
}
