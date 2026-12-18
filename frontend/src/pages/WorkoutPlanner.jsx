import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import PageHeader from '../components/PageHeader';
import Icon from '../components/Icon';
import Accordion from '../components/Accordion';
import WorkoutLogger from '../components/WorkoutLogger';
import { WorkoutPlanView } from '../components/PlanViews';
import { PageLoader, ErrorBox, EmptyState, Spinner } from '../components/Loader';
import { MUSCLE_GROUPS, formatDate } from '../utils';

function WorkoutPlanner() {
  const showToast = useToast();
  const [plans, setPlans] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('active');

  // AI generator form
  const [form, setForm] = useState({ targetMuscles: [], sessionLength: 60, daysPerWeek: '', notes: '' });
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(null); // { plan, inputs } waiting to be saved
  const [genError, setGenError] = useState('');
  const [saving, setSaving] = useState(false);

  const [logging, setLogging] = useState(null); // session being logged

  function load() {
    Promise.all([api.get('/ai/plans?type=workout'), api.get('/workouts/templates')])
      .then(([p, t]) => {
        setPlans(p.plans);
        setTemplates(t.templates);
      })
      .catch((err) => setError(err.message));
  }

  useEffect(load, []);

  function toggleMuscle(m) {
    const list = form.targetMuscles.includes(m) ? form.targetMuscles.filter((x) => x !== m) : [...form.targetMuscles, m];
    setForm({ ...form, targetMuscles: list });
  }

  async function generate(e) {
    e.preventDefault();
    setGenerating(true);
    setGenError('');
    setGenerated(null);
    try {
      const body = { ...form, daysPerWeek: form.daysPerWeek ? Number(form.daysPerWeek) : undefined };
      const data = await api.post('/ai/workout-plan', body);
      setGenerated(data);
    } catch (err) {
      setGenError(err.message);
    }
    setGenerating(false);
  }

  async function savePlan(body, message) {
    setSaving(true);
    try {
      await api.post('/ai/plans', body);
      showToast(message);
      setGenerated(null);
      setTab('active');
      load();
    } catch (err) {
      showToast(err.message, 'error');
    }
    setSaving(false);
  }

  async function activate(id) {
    try {
      await api.put(`/ai/plans/${id}/activate`);
      showToast('Plan activated');
      load();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  async function remove(id) {
    if (!window.confirm('Delete this saved plan?')) return;
    try {
      await api.del(`/ai/plans/${id}`);
      showToast('Plan deleted');
      load();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  function startDay(plan, day, index) {
    setLogging({ title: `${day.day}: ${day.focus}`, exercises: day.exercises, plan: plan._id, dayIndex: index });
  }

  if (error) return <ErrorBox message={error} onRetry={load} />;
  if (!plans) return <PageLoader />;

  const active = plans.find((p) => p.isActive);

  return (
    <div>
      <PageHeader title="Workout Planner" subtitle="Generate a personalised plan with AI, or start from a proven programme.">
        <button className="btn btn-outline" onClick={() => setLogging({})}>
          <Icon name="plus" size={16} /> Log a workout
        </button>
        <button className="btn btn-primary" onClick={() => setTab('generate')}>
          <Icon name="sparkles" size={16} /> Generate AI plan
        </button>
      </PageHeader>

      <div className="tabs">
        {[
          ['active', 'Active plan'],
          ['generate', 'AI plan generator'],
          ['programmes', 'Ready-made programmes'],
          ['saved', `Saved plans (${plans.length})`],
        ].map(([key, label]) => (
          <button key={key} className={`tab ${tab === key ? 'active' : ''}`} onClick={() => setTab(key)}>
            {label}
          </button>
        ))}
      </div>

      {/* Active plan */}
      {tab === 'active' &&
        (active ? (
          <div className="card">
            <div className="card-title">
              <div>
                <h2>{active.title}</h2>
                <p className="card-subtitle">
                  {active.source === 'ai' ? 'AI-generated' : 'Ready-made programme'} · saved {formatDate(active.createdAt)} · {active.plan.days.length} days per week
                </p>
              </div>
              <Link to="/track-record" className="btn btn-sm btn-outline">
                Workout history
              </Link>
            </div>
            <WorkoutPlanView plan={active.plan} onStartDay={(day, i) => startDay(active, day, i)} />
          </div>
        ) : (
          <div className="card">
            <EmptyState icon="🏋️" title="No active plan" text="Generate a plan with AI or pick a ready-made programme to get started.">
              <div className="flex" style={{ justifyContent: 'center' }}>
                <button className="btn btn-primary" onClick={() => setTab('generate')}>
                  Generate with AI
                </button>
                <button className="btn btn-outline" onClick={() => setTab('programmes')}>
                  Browse programmes
                </button>
              </div>
            </EmptyState>
          </div>
        ))}

      {/* AI generator */}
      {tab === 'generate' && (
        <div className="stack">
          <form className="card" onSubmit={generate}>
            <h2>Generate a personalised workout plan</h2>
            <p className="muted">
              Your goal, experience level and equipment come from your fitness profile. Adjust the options below if you like.
            </p>
            <div className="form-group">
              <label>Target muscle groups (optional)</label>
              <div className="chips">
                {MUSCLE_GROUPS.map((m) => (
                  <button type="button" key={m} className={`chip ${form.targetMuscles.includes(m) ? 'active' : ''}`} onClick={() => toggleMuscle(m)}>
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <div className="form-row form-row-3">
              <div className="form-group">
                <label htmlFor="g-days">Days per week</label>
                <select id="g-days" className="input" value={form.daysPerWeek} onChange={(e) => setForm({ ...form, daysPerWeek: e.target.value })}>
                  <option value="">From my profile</option>
                  {[2, 3, 4, 5, 6].map((d) => (
                    <option key={d} value={d}>
                      {d} days
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="g-length">Session length</label>
                <select id="g-length" className="input" value={form.sessionLength} onChange={(e) => setForm({ ...form, sessionLength: e.target.value })}>
                  {[30, 45, 60, 75, 90].map((m) => (
                    <option key={m} value={m}>
                      {m} minutes
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="g-notes">Notes (optional)</label>
                <input id="g-notes" className="input" maxLength={300} placeholder="e.g. avoid jumping, bad knee" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
              </div>
            </div>
            {genError && <div className="alert alert-error">{genError}</div>}
            {generating ? (
              <div className="generating">
                <Spinner small /> Your AI coach is designing your plan… this can take up to 30 seconds.
              </div>
            ) : (
              <button className="btn btn-primary">
                <Icon name="sparkles" size={16} /> Generate plan
              </button>
            )}
          </form>

          {generated && (
            <div className="card">
              <div className="card-title">
                <div>
                  <span className="badge badge-primary">AI-generated preview</span>
                  <h2 className="mt-1">{generated.plan.title}</h2>
                </div>
                <div className="flex">
                  <button className="btn btn-outline" onClick={generate} disabled={generating}>
                    <Icon name="refresh" size={16} /> Regenerate
                  </button>
                  <button
                    className="btn btn-primary"
                    disabled={saving}
                    onClick={() => savePlan({ type: 'workout', title: generated.plan.title, inputs: generated.inputs, plan: generated.plan }, 'Plan saved and set as active')}
                  >
                    <Icon name="save" size={16} /> Save plan
                  </button>
                </div>
              </div>
              <WorkoutPlanView plan={generated.plan} />
              <p className="muted small mt-2 mb-0">AI plans are general guidance. Stop and seek professional advice if you feel pain or have a medical condition.</p>
            </div>
          )}
        </div>
      )}

      {/* Ready-made programmes */}
      {tab === 'programmes' && (
        <div className="stack" style={{ gap: 0 }}>
          {templates.map((t) => (
            <Accordion
              key={t.id}
              title={t.title}
              subtitle={`${t.level} · ${t.daysPerWeek} days/week · ~${t.sessionLength} min · ${t.equipment}`}
              badge={<span className="badge" style={{ background: t.color, color: '#fff', borderColor: t.color }}>{t.level}</span>}
            >
              <div className="flex-between mt-2 mb-2">
                <span className="muted small">Exercises, sets and reps for each training day</span>
                <button className="btn btn-primary btn-sm" disabled={saving} onClick={() => savePlan({ type: 'workout', templateId: t.id }, `${t.title} is now your active plan`)}>
                  Use this programme
                </button>
              </div>
              <WorkoutPlanView plan={t} />
            </Accordion>
          ))}
        </div>
      )}

      {/* Saved plans */}
      {tab === 'saved' &&
        (plans.length === 0 ? (
          <div className="card">
            <EmptyState icon="🗂️" title="No saved plans yet" text="Plans you generate or choose will be saved here." />
          </div>
        ) : (
          <div className="grid grid-auto">
            {plans.map((p) => (
              <div key={p._id} className={`card plan-card ${p.isActive ? 'active' : ''}`}>
                <div className="flex-between">
                  <span className={`badge ${p.source === 'ai' ? 'badge-primary' : 'badge-blue'}`}>{p.source === 'ai' ? 'AI plan' : 'Programme'}</span>
                  {p.isActive && <span className="badge badge-green">Active</span>}
                </div>
                <h3 className="mb-0">{p.title}</h3>
                <p className="muted small mb-0">
                  {p.plan.days.length} days · saved {formatDate(p.createdAt)}
                </p>
                <p className="small mb-0">{p.plan.days.map((d) => d.focus).join(' · ')}</p>
                <div className="flex mt-1">
                  {!p.isActive && (
                    <button className="btn btn-sm btn-primary" onClick={() => activate(p._id)}>
                      Set active
                    </button>
                  )}
                  <button className="btn btn-sm btn-ghost" onClick={() => remove(p._id)}>
                    <Icon name="trash" size={14} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ))}

      {logging && <WorkoutLogger initial={logging} onClose={() => setLogging(null)} onSaved={() => setLogging(null)} />}
    </div>
  );
}

export default WorkoutPlanner;
