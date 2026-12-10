import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getEntryById } from '../../../../model';
import WorkForm from '../../../worktest/WorkForm';

export default async function EditEntryPage({ params }) {
  const { id } = await params;
  if (!/^\d+$/.test(id) || Number(id) < 1 || Number(id) > 2147483647) {
    notFound();
  }
  const entry = await getEntryById(id);
  if (!entry) notFound();

  // JSON converts database Date objects to strings for the form's initial state.
  const initialEntry = JSON.parse(JSON.stringify(entry));
  // Preserve the calendar date using the server's database date representation.
  if (entry.date instanceof Date) {
    initialEntry.date = [
      entry.date.getFullYear(),
      String(entry.date.getMonth() + 1).padStart(2, '0'),
      String(entry.date.getDate()).padStart(2, '0'),
    ].join('-');
  }

  return (
    <main>
      <Link href={`/entries/${entry.id}`}>Cancel and return to entry</Link>
      <h1>Edit Work Entry {entry.id}</h1>
      <WorkForm key={entry.id} initialEntry={initialEntry} />
    </main>
  );
}
