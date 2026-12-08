'use client';
import { useState } from 'react';

const CHECK_BUTTONS = [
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

export default function WorkForm() {
  const [teamLeader, setTeamLeader] = useState('');
  const [press, setPress] = useState('');
  const [date, setDate] = useState('');
  const [crew, setCrew] = useState('');
  const [checks, setChecks] = useState({});


  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('/api/workchecklist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ teamLeader, press, date, crew, ...checks }),
    });
    if (response.ok) {
      setTeamLeader('');
      setPress('');
      setDate('');
      setCrew('');
      setChecks({});
    }
  };
  return (
    <form onSubmit={handleSubmit} id="work-form">
      <input
        type="text" value={teamLeader} onChange={(e) => setTeamLeader(e.target.value)} placeholder="Team Leader"
      />
      <input
        type="text" value={press} onChange={(e) => setPress(e.target.value)} placeholder="Press"
      />
      
      <input
        type="date" value={date} onChange={(e) => setDate(e.target.value)} placeholder="Date"
      />
      <input
        type="text" value={crew} onChange={(e) => setCrew(e.target.value)} placeholder="Crew"
      />
      {CHECK_BUTTONS.map(([field, label]) => (
        <button
          key={field}
          type="button"
          onClick={() => {
            const timestamp = new Date().toISOString();
            setChecks((previous) => ({ ...previous, [field]: timestamp }));
          }}
        >
          {label}{checks[field] ? `: ${new Date(checks[field]).toLocaleTimeString()}` : ''}
        </button>
      ))}
      <button type="submit">Create Work Entry</button>
    </form>
  );
}

