import { useEffect, useState } from 'react';
import api from '../services/api';
import PageHeader from '../components/PageHeader';
import Icon from '../components/Icon';
import { PageLoader, ErrorBox, EmptyState } from '../components/Loader';

const LEVEL_BADGE = { Beginner: 'badge-green', Intermediate: 'badge-amber', Advanced: 'badge-red' };

function ExerciseCard({ exercise }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card exercise-card">
      <div className="flex-between">
        <span className="badge badge-primary">{exercise.muscleGroup}</span>
        <span className={`badge ${LEVEL_BADGE[exercise.level]}`}>{exercise.level}</span>
      </div>
      <h3>{exercise.name}</h3>
      <p className="muted small mb-0">
        Targets: {exercise.muscles.join(', ')} · {exercise.equipment}
      </p>
      <div className="exercise-meta">
        <span>
          <Icon name="refresh" size={15} /> {exercise.sets} sets
        </span>
        <span>
          <Icon name="activity" size={15} /> {exercise.reps} reps
        </span>
        <span>
          <Icon name="clock" size={15} /> {exercise.rest ? `${exercise.rest}s rest` : 'No rest'}
        </span>
      </div>
      {open && (
        <>
          <ol className="exercise-steps">
            {exercise.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
          {exercise.tip && (
            <div className="tip">
              <strong>Tip:</strong> {exercise.tip}
            </div>
          )}
        </>
      )}
      <button className="btn btn-sm btn-outline" style={{ alignSelf: 'flex-start' }} onClick={() => setOpen(!open)}>
        {open ? 'Hide instructions' : 'How to do it'}
      </button>
    </div>
  );
}

function ExerciseLibrary() {
  const [exercises, setExercises] = useState(null);
  const [muscleGroups, setMuscleGroups] = useState([]);
  const [search, setSearch] = useState('');
  const [muscle, setMuscle] = useState('All');
  const [level, setLevel] = useState('All');
  const [error, setError] = useState('');

  // Ask the server for matching exercises whenever a filter changes.
  // The small delay avoids a request on every key press while typing.
  useEffect(() => {
    const timer = setTimeout(() => {
      const query = new URLSearchParams({ search, muscle, level }).toString();
      api
        .get(`/exercises?${query}`)
        .then((data) => {
          setExercises(data.exercises);
          setMuscleGroups(data.muscleGroups);
          setError('');
        })
        .catch((err) => setError(err.message));
    }, 250);
    return () => clearTimeout(timer);
  }, [search, muscle, level]);

  return (
    <div>
      <PageHeader title="Exercise Library" subtitle="Step-by-step instructions, sets, reps and rest times for every exercise." />

      <div className="card filter-bar">
        <div className="input-group">
          <Icon name="search" size={18} />
          <input className="input" placeholder="Search exercises, muscles or equipment…" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search exercises" />
        </div>
        <div>
          <p className="filter-label">Muscle group</p>
          <div className="chips">
            {['All', ...muscleGroups].map((m) => (
              <button key={m} className={`chip ${muscle === m ? 'active' : ''}`} onClick={() => setMuscle(m)}>
                {m}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="filter-label">Level</p>
          <div className="chips">
            {['All', 'Beginner', 'Intermediate', 'Advanced'].map((l) => (
              <button key={l} className={`chip chip-dark ${level === l ? 'active' : ''}`} onClick={() => setLevel(l)}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ErrorBox message={error} />
      {!exercises && !error && <PageLoader />}
      {exercises && (
        <>
          <p className="muted small">{exercises.length} exercises found</p>
          {exercises.length === 0 ? (
            <div className="card">
              <EmptyState icon="🔍" title="No exercises match" text="Try a different search or filter." />
            </div>
          ) : (
            <div className="grid grid-auto">
              {exercises.map((e) => (
                <ExerciseCard key={e._id} exercise={e} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default ExerciseLibrary;
