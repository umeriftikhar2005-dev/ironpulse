import { useEffect, useState } from 'react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import PageHeader from '../components/PageHeader';
import Icon from '../components/Icon';
import ProgressBar from '../components/ProgressBar';
import MealForm from '../components/MealForm';
import { PageLoader, ErrorBox } from '../components/Loader';
import { MEAL_TYPES, todayStr, addDays, formatDate, round } from '../utils';

const GLASS_ML = 250;

function NutritionTracker() {
  const showToast = useToast();
  const [date, setDate] = useState(todayStr());
  const [meals, setMeals] = useState(null);
  const [targets, setTargets] = useState(null);
  const [waterMl, setWaterMl] = useState(0);
  const [error, setError] = useState('');
  const [dialog, setDialog] = useState(null); // meal being added/edited

  function load() {
    setError('');
    Promise.all([api.get(`/meals?date=${date}`), api.get('/profile/targets'), api.get(`/progress/water?date=${date}`)])
      .then(([m, t, w]) => {
        setMeals(m.meals);
        setTargets(t.targets);
        setWaterMl(w.waterMl);
      })
      .catch((err) => setError(err.message));
  }

  useEffect(load, [date]);

  async function deleteMeal(meal) {
    if (!window.confirm(`Delete "${meal.name}"?`)) return;
    try {
      await api.del(`/meals/${meal._id}`);
      showToast('Meal deleted');
      load();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  async function changeWater(glasses) {
    const amount = Math.max(0, waterMl + glasses * GLASS_ML);
    setWaterMl(amount);
    try {
      await api.put('/progress/water', { date, waterMl: amount });
    } catch (err) {
      showToast(err.message, 'error');
      load();
    }
  }

  function closeDialog(saved) {
    setDialog(null);
    if (saved) load();
  }

  if (error && !meals) return <ErrorBox message={error} onRetry={load} />;
  if (!meals || !targets) return <PageLoader />;

  const totals = meals.reduce(
    (s, m) => ({ calories: s.calories + m.calories, protein: s.protein + m.protein, carbs: s.carbs + m.carbs, fat: s.fat + m.fat }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );
  const remaining = targets.calories - totals.calories;
  const glasses = Math.round(waterMl / GLASS_ML);
  const targetGlasses = Math.round(targets.waterMl / GLASS_ML);

  const macroRows = [
    { label: 'Calories', value: totals.calories, target: targets.calories, unit: 'kcal', color: 'var(--primary)' },
    { label: 'Protein', value: totals.protein, target: targets.protein, unit: 'g', color: 'var(--purple)' },
    { label: 'Carbohydrates', value: totals.carbs, target: targets.carbs, unit: 'g', color: 'var(--amber)' },
    { label: 'Fat', value: totals.fat, target: targets.fat, unit: 'g', color: 'var(--green)' },
  ];

  return (
    <div>
      <PageHeader title="Nutrition Tracker" subtitle="Log your meals and water, and keep an eye on your calories and macros.">
        <div className="date-nav">
          <button className="icon-btn" onClick={() => setDate(addDays(date, -1))} aria-label="Previous day">
            <Icon name="chevronLeft" />
          </button>
          <input type="date" className="input" value={date} onChange={(e) => e.target.value && setDate(e.target.value)} aria-label="Date" />
          <button className="icon-btn" onClick={() => setDate(addDays(date, 1))} aria-label="Next day">
            <Icon name="chevronRight" />
          </button>
          {date !== todayStr() && (
            <button className="btn btn-sm btn-outline" onClick={() => setDate(todayStr())}>
              Today
            </button>
          )}
        </div>
      </PageHeader>

      <div className="grid grid-3">
        {/* Meal sections */}
        <div className="span-2 stack">
          {MEAL_TYPES.map((type) => {
            const items = meals.filter((m) => m.mealType === type.value);
            const kcal = items.reduce((s, m) => s + m.calories, 0);
            return (
              <div key={type.value} className="card meal-section">
                <div className="meal-section-head">
                  <div>
                    <h3>{type.label}</h3>
                    <span className="muted small">{round(kcal)} kcal</span>
                  </div>
                  <button className="btn btn-sm btn-soft" onClick={() => setDialog({ date, mealType: type.value })}>
                    <Icon name="plus" size={14} /> Add food
                  </button>
                </div>
                {items.length === 0 ? (
                  <p className="muted small" style={{ padding: '14px 20px', margin: 0 }}>
                    Nothing logged yet.
                  </p>
                ) : (
                  items.map((m) => (
                    <div key={m._id} className="food-row">
                      <div className="food-row-info">
                        <strong>{m.name}</strong>
                        <span className="macro-line">
                          {m.quantity && <span>{m.quantity}</span>}
                          <span>P {round(m.protein)} g</span>
                          <span>C {round(m.carbs)} g</span>
                          <span>F {round(m.fat)} g</span>
                        </span>
                      </div>
                      <span className="food-row-kcal">{round(m.calories)} kcal</span>
                      <button className="icon-btn" onClick={() => setDialog(m)} aria-label={`Edit ${m.name}`}>
                        <Icon name="edit" size={16} />
                      </button>
                      <button className="icon-btn danger" onClick={() => deleteMeal(m)} aria-label={`Delete ${m.name}`}>
                        <Icon name="trash" size={16} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            );
          })}
        </div>

        {/* Daily summary + water */}
        <div className="stack">
          <div className="card">
            <h3>Daily summary</h3>
            <p className="muted small">{formatDate(date, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
            <div className="text-center" style={{ margin: '6px 0 18px' }}>
              <div className="stat-value" style={{ color: remaining >= 0 ? 'var(--text)' : 'var(--red)' }}>
                {Math.abs(round(remaining)).toLocaleString()}
              </div>
              <span className="muted small">{remaining >= 0 ? 'kcal remaining' : 'kcal over target'}</span>
            </div>
            <div className="macro-summary">
              {macroRows.map((r) => (
                <div key={r.label}>
                  <div className="macro-row-label">
                    <span>{r.label}</span>
                    <span className="muted">
                      {round(r.value)} / {r.target} {r.unit}
                    </span>
                  </div>
                  <ProgressBar value={r.value} max={r.target} color={r.color} />
                </div>
              ))}
            </div>
            <p className="muted small mt-2 mb-0">
              {targets.source === 'plan' ? 'Targets come from your active diet plan.' : 'Targets are estimated from your profile.'}
            </p>
          </div>

          <div className="card">
            <div className="flex-between">
              <h3 className="mb-0">Water intake</h3>
              <span className="stat-icon tone-blue">
                <Icon name="droplet" size={18} />
              </span>
            </div>
            <div className="stat-value mt-1">
              {(waterMl / 1000).toFixed(2)} <small>/ {(targets.waterMl / 1000).toFixed(1)} L</small>
            </div>
            <div className="water-glasses" aria-label={`${glasses} of ${targetGlasses} glasses`}>
              {Array.from({ length: Math.max(targetGlasses, glasses) }).map((_, i) => (
                <span key={i} className={`water-glass ${i < glasses ? 'full' : ''}`} />
              ))}
            </div>
            <div className="flex">
              <button className="btn btn-outline btn-sm" onClick={() => changeWater(-1)} disabled={waterMl === 0}>
                <Icon name="minus" size={14} /> Remove
              </button>
              <button className="btn btn-primary btn-sm" onClick={() => changeWater(1)}>
                <Icon name="plus" size={14} /> Add glass (250 ml)
              </button>
            </div>
          </div>
        </div>
      </div>

      {dialog && <MealForm initial={dialog} onClose={() => closeDialog(false)} onSaved={() => closeDialog(true)} />}
    </div>
  );
}

export default NutritionTracker;
