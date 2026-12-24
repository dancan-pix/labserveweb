'use client';

/**
 * The last-resort error boundary. It replaces the root layout, so it must
 * render its own <html> and <body> and cannot use the site shell or any
 * styling that depends on it.
 */
export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang='en'>
      <body>
        <main
          style={{
            display: 'flex',
            minHeight: '100vh',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'center',
            gap: '1rem',
            padding: '2rem',
            fontFamily: 'system-ui, sans-serif',
          }}
        >
          <h1>Something went wrong</h1>
          <p>
            The page could not be loaded. Reloading usually resolves it; if it
            does not, please get in touch.
          </p>
          <button type='button' onClick={reset}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
