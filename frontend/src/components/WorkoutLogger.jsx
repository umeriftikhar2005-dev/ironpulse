import { useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Modal from './Modal';
import Icon from './Icon';
import { Spinner } from './Loader';
import { todayStr, displayWeight, toKg } from '../utils';

const emptyRow = { name: '', sets: 3, reps: '10', weight: '' };

// Dialog to log (or edit) a workout.
// "initial" can be an existing workout (edit), or a plan session { title, exercises, plan, dayIndex }.
function WorkoutLogger({ initial = {}, onClose, onSaved }) {
  const { units } = useAuth();
  const showToast = useToast();
  const isEdit = Boolean(initial._id);

  const [form, setForm] = useState({
    title: initial.title || '',
    date: initial.date || todayStr(),
    durationMin: initial.durationMin || 45,
    notes: initial.notes || '',
  });
  const [rows, setRows] = useState(
    initial.exercises && initial.exercises.length
      ? initial.exercises.map((e) => ({
          name: e.name,
          sets: e.sets || 3,
          reps: e.reps || '',
          weight: e.weight ? displayWeight(e.weight, units) : '',
        }))
      : [{ ...emptyRow }]
  );
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const setField = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function setRow(index, field, value) {
    setRows(rows.map((r, i) => (i === index ? { ...r, [field]: value } : r)));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const exercises = rows.filter((r) => r.name.trim());
    if (!form.title.trim()) return setError('Please give the workout a title');
    if (exercises.length === 0) return setError('Add at least one exercise');
    if (Number(form.durationMin) <= 0) return setError('Duration must be more than 0 minutes');

    setSaving(true);
    setError('');
    const body = {
      title: form.title.trim(),
      date: form.date,
      durationMin: Number(form.durationMin),
      notes: form.notes,
      completed: true,
      exercises: exercises.map((r) => ({
        name: r.name.trim(),
        sets: Number(r.sets) || 0,
        reps: String(r.reps),
        weight: r.weight ? toKg(r.weight, units) : 0,
      })),
    };
    if (initial.plan) {
      body.plan = initial.plan;
      body.dayIndex = initial.dayIndex;
    }

    try {
      if (isEdit) await api.put(`/workouts/${initial._id}`, body);
      else await api.post('/workouts', body);
      showToast(isEdit ? 'Workout updated' : 'Workout completed! Great job 💪');
      onSaved();
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <Modal title={isEdit ? 'Edit workout' : 'Log workout'} onClose={onClose} wide>
      <form onSubmit={handleSubmit}>
        {error && <div className="alert alert-error">{error}</div>}
        <div className="form-row form-row-3">
          <div className="form-group">
            <label htmlFor="w-title">Title</label>
            <input id="w-title" name="title" className="input" value={form.title} onChange={setField} placeholder="e.g. Push day" />
          </div>
          <div className="form-group">
            <label htmlFor="w-date">Date</label>
            <input id="w-date" name="date" type="date" className="input" value={form.date} max={todayStr()} onChange={setField} />
          </div>
          <div className="form-group">
            <label htmlFor="w-duration">Duration (min)</label>
            <input id="w-duration" name="durationMin" type="number" min="1" className="input" value={form.durationMin} onChange={setField} />
          </div>
        </div>

        <label>Exercises</label>
        <div className="log-row log-row-head mt-1">
          <span>Exercise</span>
          <span>Sets</span>
          <span>Reps</span>
          <span>Weight ({units})</span>
          <span />
        </div>
        {rows.map((row, i) => (
          <div className="log-row" key={i}>
            <input className="input" placeholder="Exercise name" value={row.name} onChange={(e) => setRow(i, 'name', e.target.value)} aria-label="Exercise name" />
            <input className="input" type="number" min="0" value={row.sets} onChange={(e) => setRow(i, 'sets', e.target.value)} aria-label="Sets" />
            <input className="input" value={row.reps} onChange={(e) => setRow(i, 'reps', e.target.value)} aria-label="Reps" />
            <input className="input" type="number" min="0" step="0.5" placeholder="0" value={row.weight} onChange={(e) => setRow(i, 'weight', e.target.value)} aria-label="Weight" />
            <button type="button" className="icon-btn danger" onClick={() => setRows(rows.filter((_, j) => j !== i))} aria-label="Remove exercise" disabled={rows.length === 1}>
              <Icon name="trash" size={18} />
            </button>
          </div>
        ))}
        <button type="button" className="btn btn-soft btn-sm" onClick={() => setRows([...rows, { ...emptyRow }])}>
          <Icon name="plus" size={16} /> Add exercise
        </button>

        <div className="form-group mt-2">
          <label htmlFor="w-notes">Notes (optional)</label>
          <textarea id="w-notes" name="notes" className="input" value={form.notes} onChange={setField} placeholder="How did it feel?" />
        </div>

        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" disabled={saving}>
            {saving ? <Spinner small /> : isEdit ? 'Save changes' : 'Complete workout'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default WorkoutLogger;
