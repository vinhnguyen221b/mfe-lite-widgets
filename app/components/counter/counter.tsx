"use client";

import { useEffect, useState } from "react";

// Shows where the code came from next to the page it runs on: two different origins when embedded in the shell.
export function Counter({ codeFrom }: { codeFrom: string }) {
  const [count, setCount] = useState(0);
  const [pageOrigin, setPageOrigin] = useState<string | null>(null);

  // Runs only after hydration, so "not hydrated yet" in the HTML means this project's JavaScript has not run.
  useEffect(() => setPageOrigin(window.location.origin), []);

  return (
    <>
      <dl className="facts">
        <dt>Code from</dt>
        <dd>{codeFrom}</dd>
        <dt>Running on</dt>
        <dd data-testid="page-origin">{pageOrigin ?? "not hydrated yet"}</dd>
      </dl>
      <button
        type="button"
        className="counter"
        data-testid="counter"
        data-hydrated={pageOrigin ? "yes" : "no"}
        disabled={!pageOrigin}
        onClick={() => setCount((c) => c + 1)}
      >
        Click <strong aria-label={`${count} clicks`}>{count}</strong>
      </button>
    </>
  );
}
