import "./globals.css";

export const metadata = {
  title: "Marquee — Movie Explorer (SSR)",
  description:
    "A movie explorer built with Next.js Server-Side Rendering: data is fetched directly in Server Components before HTML reaches the browser.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="filmstrip" aria-hidden="true" />
        <header className="site-header">
          <a href="/" className="brand">
            <span className="brand-mark">●</span>
            Marquee
            <span className="brand-tag">SSR</span>
          </a>
          <p className="header-note">
            Rendering mode: <strong>Server-Side (Server Components)</strong>
          </p>
        </header>
        <main className="page">{children}</main>
        <div className="filmstrip" aria-hidden="true" />
        <footer className="site-footer">
          Data courtesy of the OMDb API · Built to demonstrate SSR
        </footer>
      </body>
    </html>
  );
}
