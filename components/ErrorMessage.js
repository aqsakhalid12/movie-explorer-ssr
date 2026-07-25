export default function ErrorMessage({ message }) {
  return (
    <div className="state-block" role="alert">
      <div className="error-box">
        <strong>Something went wrong</strong>
        {message || "Please try again in a moment."}
      </div>
    </div>
  );
}
