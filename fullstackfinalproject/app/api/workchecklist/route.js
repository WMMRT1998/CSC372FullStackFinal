// app/api/workchecklist/route.js
import {getAllEntries, createEntry, CHECK_FIELDS} from '../../../model';

export async function GET() {
  const entries = await getAllEntries();
  return new Response(JSON.stringify(entries), {
    headers: { 'Content-Type': 'application/json' }
  });
}

export async function POST(request) {
  const entry = await request.json();
  const { teamLeader, press, date, crew } = entry;
  if (teamLeader == null || press == null || date == null || crew == null) {
    return new Response(JSON.stringify({ error: 'Missing required fields' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }
  for (const field of CHECK_FIELDS) {
    const timestamp = entry[field];
    if (timestamp != null && timestamp !== '' && (typeof timestamp !== 'string' || Number.isNaN(Date.parse(timestamp)))) {
      return new Response(JSON.stringify({ error: `Invalid ${field} timestamp` }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  }
  const newEntry = await createEntry(entry);
  return new Response(JSON.stringify(newEntry), {
    headers: { 'Content-Type': 'application/json' }
  });
}


