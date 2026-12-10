// app/api/workchecklist/[id]/route.js
import { getEntryById, deleteEntry, updateEntry, CHECK_FIELDS } from '../../../../model';

export async function GET(request, { params }) {
  const { id } = await params;
  if (!/^\d+$/.test(id) || Number(id) < 1 || Number(id) > 2147483647) {
    return new Response(JSON.stringify({ error: 'Invalid entry ID' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const entry = await getEntryById(id);
  return new Response(JSON.stringify(entry || { error: 'Entry not found' }), {
    status: entry ? 200 : 404,
    headers: { 'Content-Type': 'application/json' }
  });
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  if (!/^\d+$/.test(id) || Number(id) < 1 || Number(id) > 2147483647) {
    return new Response(JSON.stringify({ error: 'Invalid entry ID' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const deletedEntry = await deleteEntry(id);
  return new Response(JSON.stringify(deletedEntry || { error: 'Entry not found' }), {
    status: deletedEntry ? 200 : 404,
    headers: { 'Content-Type': 'application/json' }
  });
}

// PUT replaces the editable fields of one existing entry.
export async function PUT(request, { params }) {
  const { id } = await params;
  if (!/^\d+$/.test(id) || Number(id) < 1 || Number(id) > 2147483647) {
    return Response.json({ error: 'Invalid entry ID' }, { status: 400 });
  }

  let entry;
  try {
    entry = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
  }
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)
    || ['teamLeader', 'press', 'date', 'crew'].some((field) => typeof entry[field] !== 'string')
    || !entry.teamLeader.trim() || !entry.press.trim()) {
    return Response.json({ error: 'Provide team leader, press, date, and crew fields' }, { status: 400 });
  }
  // Reject impossible calendar dates before sending them to PostgreSQL.
  const parsedDate = new Date(`${entry.date}T00:00:00.000Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.date) || Number.isNaN(parsedDate.getTime())
    || parsedDate.toISOString().slice(0, 10) !== entry.date) {
    return Response.json({ error: 'Invalid entry date' }, { status: 400 });
  }
  for (const field of CHECK_FIELDS) {
    const timestamp = entry[field];
    if (timestamp != null && timestamp !== ''
      && (typeof timestamp !== 'string' || Number.isNaN(Date.parse(timestamp)))) {
      return Response.json({ error: `Invalid ${field} timestamp` }, { status: 400 });
    }
  }

  try {
    const updatedEntry = await updateEntry(id, entry);
    return Response.json(updatedEntry || { error: 'Entry not found' }, {
      status: updatedEntry ? 200 : 404,
    });
  } catch (error) {
    console.error('Failed to update work entry:', error);
    return Response.json({ error: 'Unable to save the entry. Please try again.' }, { status: 500 });
  }
}
