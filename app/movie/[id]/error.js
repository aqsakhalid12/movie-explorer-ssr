"use client";

import Link from "next/link";
import ErrorMessage from "../../../components/ErrorMessage";

export default function Error({ error, reset }) {
  return (
    <div className="state-block">
      <ErrorMessage message={error?.message || "Movie not found."} />
      <div style={{ display: "flex", gap: 10 }}>
        <button className="search-button" onClick={() => reset()}>
          Try again
        </button>
        <Link href="/" className="back-link">
          ← Back to results
        </Link>
      </div>
    </div>
  );
}
