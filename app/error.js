"use client";

import ErrorMessage from "../components/ErrorMessage";

// Next.js requires error boundaries to be Client Components so they
// can recover via the reset() callback, even though the error itself
// originated from a server-side fetch in page.js.
export default function Error({ error, reset }) {
  return (
    <div className="state-block">
      <ErrorMessage message={error?.message} />
      <button className="search-button" onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
}
