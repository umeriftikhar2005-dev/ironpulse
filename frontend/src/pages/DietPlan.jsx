import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import PageHeader from '../components/PageHeader';
import Icon from '../components/Icon';
import Accordion from '../components/Accordion';
import { DietPlanView, MacroTiles } from '../components/PlanViews';
import { PageLoader, ErrorBox, EmptyState, Spinner } from '../components/Loader';
import { ACTIVITY, formatDate } from '../utils';

const DIET_TYPES = ['No preference', 'Halal', 'Vegetarian', 'Vegan', 'Pescatarian', 'High protein', 'Low carb'];

function DietPlan() {
  const showToast = useToast();
  const [plans, setPlans] = useState(null);
  const [targets, setTargets] = useState(null);
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');

  const [form, setForm] = useState({ activityLevel: '', dietType: 'No preference', allergies: '', mealsPerDay: 4, cuisine: '' });
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(null);
  const [genError, setGenError] = useState('');
  const [saving, setSaving] = useState(false);

  function load() {
    Promise.all([api.get('/ai/plans?type=diet'), api.get('/profile/targets'), api.get('/profile')])
      .then(([p, t, pr]) => {
        setPlans(p.plans);
        setTargets(t.targets);
        setProfile(pr.profile);
        setForm((f) => ({ ...f, activityLevel: f.activityLevel || (pr.profile && pr.profile.activityLevel) || 'moderate' }));
      })
      .catch((err) => setError(err.message));
  }

  useEffect(load, []);

  const setField = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function generate(e) {
    e.preventDefault();
    setGenerating(true);
    setGenError('');
    setGenerated(null);
    try {
      setGenerated(await api.post('/ai/diet-plan', form));
    } catch (err) {
      setGenError(err.message);
    }
    setGenerating(false);
  }

  async function save() {
    setSaving(true);
    try {
      await api.post('/ai/plans', { type: 'diet', title: generated.plan.title, inputs: generated.inputs, plan: generated.plan });
      showToast('Diet plan saved. Your nutrition targets are updated.');
      setGenerated(null);
      load();
    } catch (err) {
      showToast(err.message, 'error');
    }
    setSaving(false);
  }

  async function activate(id) {
    try {
      await api.put(`/ai/plans/${id}/activate`);
      showToast('Diet plan activated');
      load();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  async function remove(id) {
    if (!window.confirm('Delete this diet plan?')) return;
    try {
      await api.del(`/ai/plans/${id}`);
      showToast('Diet plan deleted');
      load();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  if (error) return <ErrorBox message={error} onRetry={load} />;
  if (!plans) return <PageLoader />;

  const active = plans.find((p) => p.isActive);

  return (
    <div className="stack">
      <PageHeader title="Diet Plan" subtitle="AI-generated daily calorie and macro targets with meal suggestions.">
        <Link to="/nutrition" className="btn btn-outline">
          <Icon name="utensils" size={16} /> Nutrition Tracker
        </Link>
      </PageHeader>

      {/* Current targets */}
      <div className="card">
        <div className="card-title">
          <div>
            <h2>Your daily targets</h2>
            <p className="card-subtitle">
              {targets.source === 'plan'
                ? `From your active diet plan: ${active ? active.title : ''}`
                : 'Estimated with the Mifflin–St Jeor equation from your profile. Generate a plan to personalise them.'}
            </p>
          </div>
          {profile && <span className="badge">{profile.weight} kg · {profile.height} cm · {profile.age} y</span>}
        </div>
        <MacroTiles calories={targets.calories} protein={targets.protein} carbs={targets.carbs} fat={targets.fat} />
      </div>

      {/* Generator */}
      <form className="card" onSubmit={generate}>
        <h2>Generate a personalised diet plan</h2>
        <p className="muted">Uses your age, height, weight and goal from your profile, plus the options below.</p>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="d-activity">Activity level</label>
            <select id="d-activity" name="activityLevel" className="input" value={form.activityLevel} onChange={setField}>
              {ACTIVITY.map((a) => (
                <option key={a.value} value={a.value}>
                  {a.label} – {a.hint}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="d-type">Diet preference</label>
            <select id="d-type" name="dietType" className="input" value={form.dietType} onChange={setField}>
              {DIET_TYPES.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="form-row form-row-3">
          <div className="form-group">
            <label htmlFor="d-meals">Meals per day</label>
            <select id="d-meals" name="mealsPerDay" className="input" value={form.mealsPerDay} onChange={setField}>
              {[3, 4, 5, 6].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="d-allergies">Allergies / foods to avoid</label>
            <input id="d-allergies" name="allergies" className="input" maxLength={200} placeholder="e.g. peanuts, lactose" value={form.allergies} onChange={setField} />
          </div>
          <div className="form-group">
            <label htmlFor="d-cuisine">Preferred cuisine</label>
            <input id="d-cuisine" name="cuisine" className="input" maxLength={100} placeholder="e.g. Pakistani, Mediterranean" value={form.cuisine} onChange={setField} />
          </div>
        </div>
        {genError && <div className="alert alert-error">{genError}</div>}
        {generating ? (
          <div className="generating">
            <Spinner small /> Building your meal plan… this can take up to 30 seconds.
          </div>
        ) : (
          <button className="btn btn-primary">
            <Icon name="sparkles" size={16} /> Generate diet plan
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
              <button className="btn btn-outline" onClick={generate}>
                <Icon name="refresh" size={16} /> Regenerate
              </button>
              <button className="btn btn-primary" onClick={save} disabled={saving}>
                <Icon name="save" size={16} /> Save plan
              </button>
            </div>
          </div>
          <DietPlanView plan={generated.plan} />
          <p className="muted small mt-2 mb-0">
            General nutrition guidance only. People with medical conditions, pregnancy or eating disorders should follow a registered dietitian's advice.
          </p>
        </div>
      )}

      {/* Active + saved plans */}
      <div>
        <h2>Saved diet plans</h2>
        {plans.length === 0 ? (
          <div className="card">
            <EmptyState icon="🥗" title="No saved diet plans" text="Generate a plan above and save it to see it here." />
          </div>
        ) : (
          plans.map((p) => (
            <Accordion
              key={p._id}
              defaultOpen={p.isActive}
              title={p.title}
              subtitle={`${p.plan.calories} kcal · P ${p.plan.protein} g · C ${p.plan.carbs} g · F ${p.plan.fat} g · saved ${formatDate(p.createdAt)}`}
              badge={p.isActive ? <span className="badge badge-green">Active</span> : null}
            >
              <div className="flex mt-2 mb-2">
                {!p.isActive && (
                  <button className="btn btn-sm btn-primary" onClick={() => activate(p._id)}>
                    Set as active
                  </button>
                )}
                <button className="btn btn-sm btn-ghost" onClick={() => remove(p._id)}>
                  <Icon name="trash" size={14} /> Delete
                </button>
              </div>
              <DietPlanView plan={p.plan} />
            </Accordion>
          ))
        )}
      </div>
    </div>
  );
}

export default DietPlan;
