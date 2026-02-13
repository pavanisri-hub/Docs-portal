'use client';

import { useState } from 'react';

export default function Feedback() {
  const [done, setDone] = useState(false);

  return (
    <section className="mt-10 max-w-xl rounded-xl bg-gradient-to-br from-blue-50 to-white p-5 shadow-sm">
      <p className="font-semibold mb-2">Was this page helpful?</p>

      <textarea
        data-testid="feedback-input"
        className="w-full rounded-md border p-2"
        placeholder="Share your feedback…"
      />

      <button
        data-testid="feedback-submit"
        onClick={() => setDone(true)}
        className="mt-3 rounded-md bg-blue-600 px-4 py-1.5 text-white"
      >
        Submit feedback
      </button>

      {done && (
        <p data-testid="feedback-success-message" className="mt-2 text-green-600">
          Thank you for your feedback!
        </p>
      )}
    </section>
  );
}
