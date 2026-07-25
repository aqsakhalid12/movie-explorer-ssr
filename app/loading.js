import Loader from "../components/Loader";

// Shown automatically by Next.js while the async Server Component
// above (page.js) is awaiting its data fetch — this is rendered on
// the server as part of the streaming response, not via useEffect.
export default function Loading() {
  return <Loader label="Rendering results on the server…" />;
}
