// model.js
import pool from './dbConnection.js';

export const CHECK_FIELDS = [
  'estop',
  'stepladder',
  'safetyguards',
  'safeworkarea',
  'pullrate',
  'tiedowns',
  'cycletime',
  'sprayers',
  'solidstest',
  'measuringdevice',
  'scalecheck',
  'audit',
  'loaderbar',
  'autosprayer',
  'agitator',
];

export async function createEntry(entry) {
  const { teamLeader, press, date, crew } = entry;
  const columns = ['teamleader', 'press', 'date', 'crew', ...CHECK_FIELDS];
  const values = [
    teamLeader,
    press,
    date,
    crew,
    ...CHECK_FIELDS.map((field) => entry[field] || null),
  ];
  const placeholders = values.map((_, index) => `$${index + 1}`);

  const result = await pool.query(
    `INSERT INTO workchecklist (${columns.join(', ')}) VALUES (${placeholders.join(', ')}) RETURNING *`,
    values
  );
  return result.rows[0];
}

export async function getAllEntries() {
  const result = await pool.query('SELECT * FROM workchecklist ORDER BY date DESC');
  return result.rows;
}

export async function getEntryById(entryId) {
  const result = await pool.query('SELECT * FROM workchecklist WHERE id = $1', [entryId]);
  return result.rows[0];
}

export async function updateEntry(entryId, entry) {
  const columns = ['teamleader', 'press', 'date', 'crew', ...CHECK_FIELDS];
  const values = [
    entry.teamLeader, entry.press, entry.date, entry.crew,
    ...CHECK_FIELDS.map((field) => entry[field] || null),
  ];
  // Column names come from our fixed list; submitted values use SQL parameters.
  const assignments = columns.map((column, index) => `${column} = $${index + 1}`);
  values.push(entryId);
  const result = await pool.query(
    `UPDATE workchecklist SET ${assignments.join(', ')} WHERE id = $${values.length} RETURNING *`,
    values
  );
  return result.rows[0];
}

export async function deleteEntry(entryId) {
  const result = await pool.query('DELETE FROM workchecklist WHERE id = $1 RETURNING *', [entryId]);
  return result.rows[0];
}
