'use client';
import { useState } from 'react';
import styles from './page.module.css';
export default function WorkForm() {
  const [teamLeader, setTeamLeader] = useState('');
  const [press, setPress] = useState('');
  const [date, setDate] = useState('');
  const [crew, setCrew] = useState('');
  const [estop, setEstop] = useState('');
  const [stepladder, setStepladder] = useState('');
  const [safetyguards, setSafetyguards] = useState('');
  const [safeworkarea, setSafeworkarea] = useState('');
  const [pullrate, setPullrate] = useState('');
  const [tiedowns, setTiedowns] = useState('');
  const [cycletime, setCycletime] = useState('');
  const [sprayers, setSprayers] = useState('');
  const [solidstest, setSolidstest] = useState('');
  const [measuringdevice, setMeasuringdevice] = useState('');
  const [scalecheck, setScalecheck] = useState('');
  const [audit, setAudit] = useState('');
  const [loaderbar, setLoaderbar] = useState('');
  const [autosprayer, setAutosprayer] = useState('');
  const [agitator, setAgitator] = useState('');


  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('/api/workchecklist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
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
  };
  return (
    <form onSubmit={handleSubmit} id="work-form" className={styles.work_form}>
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
      {/* type="button" records a timestamp without submitting the form. */}
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setEstop(new Date().toISOString())}
        >
          E-Stop{estop ? `: ${new Date(estop).toLocaleTimeString()}` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setStepladder(new Date().toISOString())}
        >
          Step Ladder{stepladder ? `: ${new Date(stepladder).toLocaleTimeString()}` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setSafetyguards(new Date().toISOString())}
        >
          Safety Guards{safetyguards ? `: ${new Date(safetyguards).toLocaleTimeString()}` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setSafeworkarea(new Date().toISOString())}
        >
          Safe Work Area{safeworkarea ? `: ${new Date(safeworkarea).toLocaleTimeString()}` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setPullrate(new Date().toISOString())}
        >
          Pull Rate{pullrate ? `: ${new Date(pullrate).toLocaleTimeString()}` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setTiedowns(new Date().toISOString())}
        >
          Tie Downs{tiedowns ? `: ${new Date(tiedowns).toLocaleTimeString()}` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setCycletime(new Date().toISOString())}
        >
          Cycle Time{cycletime ? `: ${new Date(cycletime).toLocaleTimeString()}` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setSprayers(new Date().toISOString())}
        >
          Sprayers{sprayers ? `: ${new Date(sprayers).toLocaleTimeString()}` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setSolidstest(new Date().toISOString())}
        >
          Solids Test{solidstest ? `: ${new Date(solidstest).toLocaleTimeString()}` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setMeasuringdevice(new Date().toISOString())}
        >
          Measuring Device{measuringdevice ? `: ${new Date(measuringdevice).toLocaleTimeString()}` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setScalecheck(new Date().toISOString())}
        >
          Scale Check{scalecheck ? `: ${new Date(scalecheck).toLocaleTimeString()}` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setAudit(new Date().toISOString())}
        >
          Audit{audit ? `: ${new Date(audit).toLocaleTimeString()}` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setLoaderbar(new Date().toISOString())}
        >
          Loader Bar{loaderbar ? `: ${new Date(loaderbar).toLocaleTimeString()}` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setAutosprayer(new Date().toISOString())}
        >
          Auto Sprayer{autosprayer ? `: ${new Date(autosprayer).toLocaleTimeString()}` : ''}
        </button>
      </div>
      <div className={styles.check_row}>
        <button
          type="button"
          onClick={() => setAgitator(new Date().toISOString())}
        >
          Agitator{agitator ? `: ${new Date(agitator).toLocaleTimeString()}` : ''}
        </button>
      </div>
      <button type="submit">Create Work Entry</button>
    </form>
  );
}

