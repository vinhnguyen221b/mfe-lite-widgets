import { ExposeRemoteComponent } from "remote-components/remote/nextjs/app";
import { VERSION, HOME } from "@/app/widget-info";

// A remote Server Component: rendered by this project, embedded in a shell page on another domain.
// No client JavaScript.
export default function HelloRemote() {
  return (
    <ExposeRemoteComponent>
      <section className="widget" data-remote="hello" data-version={VERSION}>
        <div className="widget-head">
          <h2>Hello from another domain</h2>
          <span className="from">served by: widgets</span>
        </div>
        <p>
          A Server Component. The widgets project rendered this HTML; the shell&apos;s server fetched it across domains
          while rendering its own page.
        </p>
        <dl className="facts">
          <dt>Project</dt>
          <dd>mfe-lite-widgets</dd>
          <dt>Home</dt>
          <dd>{HOME}</dd>
          <dt>Version</dt>
          <dd>{VERSION}</dd>
        </dl>
      </section>
    </ExposeRemoteComponent>
  );
}
