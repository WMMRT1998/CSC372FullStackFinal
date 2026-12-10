// app/api/workchecklist/[id]/route.js
import { getEntryById, deleteEntry } from '../../../../model';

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
