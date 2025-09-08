'use client';

export default function GlobalError({ error, reset }) {
  return (
    <html>
      <body>
        <h1>An error occurred</h1>
        <p>{error.message || 'An unexpected error occurred'}</p>
        <button onClick={() => reset()}>Try again</button>
      </body>
    </html>
  );
}