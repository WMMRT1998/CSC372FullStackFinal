'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const ENTRY_FIELDS = [
  ['id', 'Entry ID'],
  ['teamleader', 'Team Leader'],
  ['press', 'Press'],
  ['date', 'Date'],
  ['crew', 'Crew'],
  ['estop', 'E-Stop'],
  ['stepladder', 'Step Ladder'],
  ['safetyguards', 'Safety Guards'],
  ['safeworkarea', 'Safe Work Area'],
  ['pullrate', 'Pull Rate'],
  ['tiedowns', 'Tie Downs'],
  ['cycletime', 'Cycle Time'],
  ['sprayers', 'Sprayers'],
  ['solidstest', 'Solids Test'],
  ['measuringdevice', 'Measuring Device'],
  ['scalecheck', 'Scale Check'],
  ['audit', 'Audit'],
  ['loaderbar', 'Loader Bar'],
  ['autosprayer', 'Auto Sprayer'],
  ['agitator', 'Agitator'],
];

function formatValue(field, value) {
  if (value == null || value === '') {
    return ['date', 'crew'].includes(field) ? 'Not provided' : 'Not checked';
  }

  // The API returns dates and timestamps as JSON strings.
  if (field === 'date') {
    return String(value).slice(0, 10);
  }
  if (!['id', 'teamleader', 'press', 'crew'].includes(field)) {
    return `${new Date(value).toLocaleString('en-US', { timeZone: 'UTC' })} UTC`;
  }
  return value;
}

export default function EntryPage() {
  // The [id] folder supplies the ID from a URL such as /entries/1.
  const { id } = useParams();
  const [result, setResult] = useState(null);

  useEffect(() => {
    // Cancel the request if the user leaves the page or opens a different entry.
    const controller = new AbortController();

    async function loadEntry() {
      try {
        const response = await fetch(`/api/workchecklist/${encodeURIComponent(id)}`, {
          signal: controller.signal,
          cache: 'no-store',
        });
        if (!response.ok) {
          const message = response.status === 404
            ? 'Entry not found.'
            : response.status === 400
              ? 'Invalid entry ID.'
              : 'Unable to load this entry. Please try again.';
          throw new Error(message);
        }

        const entry = await response.json();
        if (!controller.signal.aborted) {
          setResult({ id, entry, error: null });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setResult({ id, entry: null, error: error.message });
        }
      }
    }

    loadEntry();
    return () => controller.abort();
  }, [id]);

  // Match the result to the current URL so an older entry is never shown while loading.
  if (result?.id !== id || result.error) {
    return (
      <main>
        <Link href="/">Back to entries</Link>
        {result?.id === id && result.error ? (
          <p role="alert">{result.error}</p>
        ) : (
          <p role="status">Loading entry...</p>
        )}
      </main>
    );
  }

  const entry = result.entry;
  return (
    <main>
      <Link href="/">Back to entries</Link>
      <h1>Work Entry {entry.id}</h1>
      <Link href={`/entries/${entry.id}/edit`}>Edit Entry</Link>
      {ENTRY_FIELDS.map(([field, label]) => (
        <p key={field}>
          <strong>{label}:</strong> {formatValue(field, entry[field])}
        </p>
      ))}
    </main>
  );
}
