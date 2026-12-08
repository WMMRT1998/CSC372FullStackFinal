// dbConnection.js

import pg from 'pg';

const pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
});

await pool.query(`
  CREATE TABLE IF NOT EXISTS workchecklist (
    id SERIAL PRIMARY KEY,
    teamleader TEXT NOT NULL,
    press TEXT NOT NULL,
    date DATE DEFAULT CURRENT_DATE,
    crew TEXT,

    -- Process checks (timestamps)
    estop TIMESTAMPTZ DEFAULT NULL,
    stepladder TIMESTAMPTZ DEFAULT NULL,
    safetyguards TIMESTAMPTZ DEFAULT NULL,
    safeworkarea TIMESTAMPTZ DEFAULT NULL,
    pullrate TIMESTAMPTZ DEFAULT NULL,
    tiedowns TIMESTAMPTZ DEFAULT NULL,
    cycletime TIMESTAMPTZ DEFAULT NULL,
    sprayers TIMESTAMPTZ DEFAULT NULL,
    solidstest TIMESTAMPTZ DEFAULT NULL,
    measuringdevice TIMESTAMPTZ DEFAULT NULL,
    scalecheck TIMESTAMPTZ DEFAULT NULL,
    audit TIMESTAMPTZ DEFAULT NULL,
    loaderbar TIMESTAMPTZ DEFAULT NULL,
    autosprayer TIMESTAMPTZ DEFAULT NULL,
    agitator TIMESTAMPTZ DEFAULT NULL
  );
`);

export default pool;
