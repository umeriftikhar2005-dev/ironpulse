import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import PageHeader from '../components/PageHeader';
import Icon from '../components/Icon';
import Accordion from '../components/Accordion';
import WorkoutLogger from '../components/WorkoutLogger';
import BodyForm from '../components/BodyForm';
import { PageLoader, ErrorBox, EmptyState } from '../components/Loader';
import { formatDate, displayWeight } from '../utils';

// Best (heaviest) weight lifted for each exercise, from the workout history
export function personalBests(workouts) {
  const bests = {};
  workouts.forEach((w) =>
    w.exercises.forEach((e) => {
      if (!e.weight) return;
      const current = bests[e.name];
      if (!current || e.weight > current.weight) bests[e.name] = { name: e.name, weight: e.weight, reps: e.reps, date: w.date };
    })
  );
  return Object.values(bests).sort((a, b) => b.weight - a.weight);
}

function TrackRecord() {
  const { units } = useAuth();
  const showToast = useToast();
  const [workouts, setWorkouts] = useState(null);
  const [entries, setEntries] = useState([]);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('workouts');
  const [dialog, setDialog] = useState(null); // { type: 'workout' | 'body', initial }

  function load() {
    Promise.all([api.get('/workouts'), api.get('/progress')])
      .then(([w, p]) => {
        setWorkouts(w.workouts);
        setEntries(p.entries.filter((e) => e.weight || e.bodyFat || e.measurements).reverse());
      })
      .catch((err) => setError(err.message));
  }

  useEffect(load, []);

  async function deleteWorkout(id) {
    if (!window.confirm('Delete this workout from your history?')) return;
    try {
      await api.del(`/workouts/${id}`);
      showToast('Workout deleted');
      load();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  async function deleteEntry(id) {
    if (!window.confirm('Delete this body record?')) return;
    try {
      await api.del(`/progress/${id}`);
      showToast('Record deleted');
      load();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  function closeDialog(saved) {
    setDialog(null);
    if (saved) load();
  }

  if (error) return <ErrorBox message={error} onRetry={load} />;
  if (!workouts) return <PageLoader />;

  const bests = personalBests(workouts);
  const m = (entry, key) => (entry.measurements && entry.measurements[key]) || '—';

  return (
    <div>
      <PageHeader title="Track Record" subtitle="Your workout history, body measurements and personal bests.">
        <button className="btn btn-outline" onClick={() => setDialog({ type: 'body', initial: {} })}>
          <Icon name="scale" size={16} /> Log body stats
        </button>
        <button className="btn btn-primary" onClick={() => setDialog({ type: 'workout', initial: {} })}>
          <Icon name="plus" size={16} /> Log workout
        </button>
      </PageHeader>

      <div className="tabs">
        <button className={`tab ${tab === 'workouts' ? 'active' : ''}`} onClick={() => setTab('workouts')}>
          Workout history ({workouts.length})
        </button>
        <button className={`tab ${tab === 'body' ? 'active' : ''}`} onClick={() => setTab('body')}>
          Weight & measurements
        </button>
        <button className={`tab ${tab === 'strength' ? 'active' : ''}`} onClick={() => setTab('strength')}>
          Personal bests
        </button>
      </div>

      {tab === 'workouts' &&
        (workouts.length === 0 ? (
          <div className="card">
            <EmptyState icon="📋" title="No workouts logged yet" text="Complete a session from your plan or log one manually." />
          </div>
        ) : (
          <div>
            {workouts.map((w) => (
              <Accordion
                key={w._id}
                title={w.title}
                subtitle={`${formatDate(w.date)} · ${w.durationMin} min · ${w.exercises.length} exercises`}
                badge={w.plan ? <span className="badge badge-primary">From plan</span> : <span className="badge">Manual</span>}
              >
                <div className="table-wrap mt-2">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Exercise</th>
                        <th>Sets</th>
                        <th>Reps</th>
                        <th>Weight</th>
                      </tr>
                    </thead>
                    <tbody>
                      {w.exercises.map((e, i) => (
                        <tr key={i}>
                          <td>{e.name}</td>
                          <td>{e.sets}</td>
                          <td>{e.reps}</td>
                          <td>{e.weight ? `${displayWeight(e.weight, units)} ${units}` : '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {w.notes && <p className="muted small mt-1">Notes: {w.notes}</p>}
                <div className="flex mt-2">
                  <button className="btn btn-sm btn-outline" onClick={() => setDialog({ type: 'workout', initial: w })}>
                    <Icon name="edit" size={14} /> Edit
                  </button>
                  <button className="btn btn-sm btn-ghost" onClick={() => deleteWorkout(w._id)}>
                    <Icon name="trash" size={14} /> Delete
                  </button>
                </div>
              </Accordion>
            ))}
          </div>
        ))}

      {tab === 'body' && (
        <div className="card">
          {entries.length === 0 ? (
            <EmptyState icon="⚖️" title="No body records yet" text="Log your weight and measurements to track changes over time." />
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Weight</th>
                    <th>Body fat</th>
                    <th>Chest</th>
                    <th>Waist</th>
                    <th>Hips</th>
                    <th>Arms</th>
                    <th>Thighs</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {entries.map((e) => (
                    <tr key={e._id}>
                      <td>{formatDate(e.date)}</td>
                      <td>{e.weight ? `${displayWeight(e.weight, units)} ${units}` : '—'}</td>
                      <td>{e.bodyFat ? `${e.bodyFat}%` : '—'}</td>
                      <td>{m(e, 'chest')}</td>
                      <td>{m(e, 'waist')}</td>
                      <td>{m(e, 'hips')}</td>
                      <td>{m(e, 'arms')}</td>
                      <td>{m(e, 'thighs')}</td>
                      <td style={{ whiteSpace: 'nowrap' }}>
                        <button className="icon-btn" onClick={() => setDialog({ type: 'body', initial: e })} aria-label="Edit record">
                          <Icon name="edit" size={16} />
                        </button>
                        <button className="icon-btn danger" onClick={() => deleteEntry(e._id)} aria-label="Delete record">
                          <Icon name="trash" size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="muted small mt-2 mb-0">Measurements are in centimetres.</p>
        </div>
      )}

      {tab === 'strength' && (
        <div className="card">
          {bests.length === 0 ? (
            <EmptyState icon="🏆" title="No personal bests yet" text="Enter the weight you lift when logging workouts to track your strength." />
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Exercise</th>
                    <th>Best weight</th>
                    <th>Reps</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {bests.map((b) => (
                    <tr key={b.name}>
                      <td>
                        <strong>{b.name}</strong>
                      </td>
                      <td>
                        {displayWeight(b.weight, units)} {units}
                      </td>
                      <td>{b.reps}</td>
                      <td>{formatDate(b.date)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {dialog && dialog.type === 'workout' && <WorkoutLogger initial={dialog.initial} onClose={() => closeDialog(false)} onSaved={() => closeDialog(true)} />}
      {dialog && dialog.type === 'body' && <BodyForm initial={dialog.initial} onClose={() => closeDialog(false)} onSaved={() => closeDialog(true)} />}
    </div>
  );
}

export default TrackRecord;
