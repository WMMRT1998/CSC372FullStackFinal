// This component runs in the browser so it can use state and handle clicks.
'use client';
import { useState } from 'react';
// CSS Modules let us apply this form's styles with styles.work_form and styles.check_row.
import styles from './page.module.css';
export default function WorkForm({ initialEntry = null }) {
  const isEditing = initialEntry !== null;
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  // Each state value holds an input's contents; its setter updates the value and screen.
  const [teamLeader, setTeamLeader] = useState(initialEntry?.teamleader ?? '');
  const [press, setPress] = useState(initialEntry?.press ?? '');
  const [date, setDate] = useState(initialEntry?.date?.slice(0, 10) ?? '');
  const [crew, setCrew] = useState(initialEntry?.crew ?? '');
  // Preserve saved timestamps when editing; empty strings represent unchecked items.
  const [estop, setEstop] = useState(initialEntry?.estop ?? '');
  const [stepladder, setStepladder] = useState(initialEntry?.stepladder ?? '');
  const [safetyguards, setSafetyguards] = useState(initialEntry?.safetyguards ?? '');
  const [safeworkarea, setSafeworkarea] = useState(initialEntry?.safeworkarea ?? '');
  const [pullrate, setPullrate] = useState(initialEntry?.pullrate ?? '');
  const [tiedowns, setTiedowns] = useState(initialEntry?.tiedowns ?? '');
  const [cycletime, setCycletime] = useState(initialEntry?.cycletime ?? '');
  const [sprayers, setSprayers] = useState(initialEntry?.sprayers ?? '');
  const [solidstest, setSolidstest] = useState(initialEntry?.solidstest ?? '');
  const [measuringdevice, setMeasuringdevice] = useState(initialEntry?.measuringdevice ?? '');
  const [scalecheck, setScalecheck] = useState(initialEntry?.scalecheck ?? '');
  const [audit, setAudit] = useState(initialEntry?.audit ?? '');
  const [loaderbar, setLoaderbar] = useState(initialEntry?.loaderbar ?? '');
  const [autosprayer, setAutosprayer] = useState(initialEntry?.autosprayer ?? '');
  const [agitator, setAgitator] = useState(initialEntry?.agitator ?? '');


  const handleSubmit = async (e) => {
    // Stop the browser's normal form submission, which would reload the page.
    e.preventDefault();
    // Send the entry to our API route and wait for its response.
    if (isSaving) return;
    setError('');
    setIsSaving(true);
    try {
      const response = await fetch(isEditing ? `/api/workchecklist/${initialEntry.id}` : '/api/workchecklist', {
        method: isEditing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Convert the input values and check timestamps into JSON for the API.
        body: JSON.stringify({
          teamLeader, press, date, crew,
          estop,
          stepladder,
          safetyguards,
          safeworkarea,
          pullrate,
          tiedowns,
          cycletime,
          sprayers,
          solidstest,
          measuringdevice,
          scalecheck,
          audit,
          loaderbar,
          autosprayer,
          agitator,
        }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.error || 'Unable to save the entry. Please try again.');
      }
      if (isEditing) {
        // Load the details page afresh so it displays the saved values.
        window.location.assign(`/entries/${initialEntry.id}`);
        return;
      }
      // Clear every input and timestamp only after the API reports a successful save.
      // If the request fails, keep the entered values so the user can try again.
      if (response.ok) {
        setTeamLeader('');
        setPress('');
        setDate('');
        setCrew('');
        setEstop('');
        setStepladder('');
        setSafetyguards('');
        setSafeworkarea('');
        setPullrate('');
        setTiedowns('');
        setCycletime('');
        setSprayers('');
        setSolidstest('');
        setMeasuringdevice('');
        setScalecheck('');
        setAudit('');
        setLoaderbar('');
        setAutosprayer('');
        setAgitator('');
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setIsSaving(false);
    }
  };
  return (
    <form onSubmit={handleSubmit} id="work-form" className={styles.work_form}>
      {/* Controlled inputs display their state value and update it as the user types. */}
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
      {/* Each check_row wrapper provides spacing and a divider through page.module.css. */}
      {/* type="button" prevents submission; each onClick saves the current UTC time as an ISO string. */}
      {/* Labels use UTC so prefilled timestamps render consistently on the server and in the browser. */}
      {/* Clicking a check again replaces its previous timestamp with the current time. */}
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setEstop(new Date().toISOString())}
        >
          E-Stop{estop ? `: ${new Date(estop).toLocaleTimeString('en-US', { timeZone: 'UTC' })} UTC` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setStepladder(new Date().toISOString())}
        >
          Step Ladder{stepladder ? `: ${new Date(stepladder).toLocaleTimeString('en-US', { timeZone: 'UTC' })} UTC` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setSafetyguards(new Date().toISOString())}
        >
          Safety Guards{safetyguards ? `: ${new Date(safetyguards).toLocaleTimeString('en-US', { timeZone: 'UTC' })} UTC` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setSafeworkarea(new Date().toISOString())}
        >
          Safe Work Area{safeworkarea ? `: ${new Date(safeworkarea).toLocaleTimeString('en-US', { timeZone: 'UTC' })} UTC` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setPullrate(new Date().toISOString())}
        >
          Pull Rate{pullrate ? `: ${new Date(pullrate).toLocaleTimeString('en-US', { timeZone: 'UTC' })} UTC` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setTiedowns(new Date().toISOString())}
        >
          Tie Downs{tiedowns ? `: ${new Date(tiedowns).toLocaleTimeString('en-US', { timeZone: 'UTC' })} UTC` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setCycletime(new Date().toISOString())}
        >
          Cycle Time{cycletime ? `: ${new Date(cycletime).toLocaleTimeString('en-US', { timeZone: 'UTC' })} UTC` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setSprayers(new Date().toISOString())}
        >
          Sprayers{sprayers ? `: ${new Date(sprayers).toLocaleTimeString('en-US', { timeZone: 'UTC' })} UTC` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setSolidstest(new Date().toISOString())}
        >
          Solids Test{solidstest ? `: ${new Date(solidstest).toLocaleTimeString('en-US', { timeZone: 'UTC' })} UTC` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setMeasuringdevice(new Date().toISOString())}
        >
          Measuring Device{measuringdevice ? `: ${new Date(measuringdevice).toLocaleTimeString('en-US', { timeZone: 'UTC' })} UTC` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setScalecheck(new Date().toISOString())}
        >
          Scale Check{scalecheck ? `: ${new Date(scalecheck).toLocaleTimeString('en-US', { timeZone: 'UTC' })} UTC` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setAudit(new Date().toISOString())}
        >
          Audit{audit ? `: ${new Date(audit).toLocaleTimeString('en-US', { timeZone: 'UTC' })} UTC` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setLoaderbar(new Date().toISOString())}
        >
          Loader Bar{loaderbar ? `: ${new Date(loaderbar).toLocaleTimeString('en-US', { timeZone: 'UTC' })} UTC` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setAutosprayer(new Date().toISOString())}
        >
          Auto Sprayer{autosprayer ? `: ${new Date(autosprayer).toLocaleTimeString('en-US', { timeZone: 'UTC' })} UTC` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setAgitator(new Date().toISOString())}
        >
          Agitator{agitator ? `: ${new Date(agitator).toLocaleTimeString('en-US', { timeZone: 'UTC' })} UTC` : ''}
        </button>
      </div>
      {/* This button submits the form, which calls handleSubmit above. */}
      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={isSaving}>
        {isSaving ? 'Saving...' : isEditing ? 'Save Changes' : 'Create Work Entry'}
      </button>
    </form>
  );
}

