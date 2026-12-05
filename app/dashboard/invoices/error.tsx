'use client';
// Chapter 12: Error page that catches unexpected errors in the invoices routes.

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  // Chapter 12: Logs the error in the browser console.
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex h-full flex-col items-center justify-center">
      <h2 className="text-center">Something went wrong!</h2>
      <button
        className="mt-4 rounded-md bg-blue-500 px-4 py-2 text-sm text-white transition-colors hover:bg-blue-400"
        onClick={
          // Chapter 12: reset tries to render the invoices page again.
          () => reset()
        }
      >
        Try again
      </button>
    </main>
  );
}