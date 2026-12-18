import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import Icon from '../components/Icon';
import ProgressBar from '../components/ProgressBar';
import WorkoutLogger from '../components/WorkoutLogger';
import MealForm from '../components/MealForm';
import BodyForm from '../components/BodyForm';
import { PageLoader, ErrorBox, EmptyState } from '../components/Loader';
import { GOALS, labelOf, todayStr, shortDate, displayWeight, round } from '../utils';

const GLASS_ML = 250;

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

function StatCard({ label, icon, tone, value, unit, target, color, children }) {
  return (
    <div className="card stat-card">
      <div className="stat-top">
        <span className="stat-label">{label}</span>
        <span className={`stat-icon ${tone}`}>
          <Icon name={icon} size={19} />
        </span>
      </div>
      <div className="stat-value">
        {value}
        {unit && <small>{unit}</small>}
      </div>
      {target !== undefined && (
        <>
          <ProgressBar value={Number(String(value).replace(/,/g, ''))} max={target} color={color} />
          <span className="muted small">
            Target: {target.toLocaleString()} {unit}
          </span>
        </>
      )}
      {children}
    </div>
  );
}

function Dashboard() {
  const { user, units } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [dialog, setDialog] = useState(null); // 'workout' | 'meal' | 'weight' | null

  function load() {
    setError('');
    api
      .get(`/dashboard?today=${todayStr()}`)
      .then(setData)
      .catch((err) => setError(err.message));
  }

  useEffect(load, []);

  async function changeWater(glasses) {
    const waterMl = Math.max(0, data.waterMl + glasses * GLASS_ML);
    setData({ ...data, waterMl }); // update the screen straight away
    try {
      await api.put('/progress/water', { date: data.today, waterMl });
    } catch (err) {
      setError(err.message);
      load();
    }
  }

  function closeDialog(saved) {
    setDialog(null);
    if (saved) load();
  }

  if (error && !data) return <ErrorBox message={error} onRetry={load} />;
  if (!data) return <PageLoader />;

  const { profile, targets, totals, nextSession, weeklyActivity, weightHistory } = data;
  const firstName = user.name.split(' ')[0];

  const weightData = weightHistory.map((w) => ({ date: shortDate(w.date), weight: displayWeight(w.weight, units) }));
  const activityData = weeklyActivity.map((d) => ({
    day: new Date(d.date + 'T00:00:00').toLocaleDateString(undefined, { weekday: 'short' }),
    minutes: d.minutes,
  }));

  return (
    <div className="stack">
      {error && <ErrorBox message={error} />}

      {/* Welcome */}
      <div className="card welcome-card">
        <div>
          <h2>
            {greeting()}, {firstName} 👋
          </h2>
          <p>{data.workedOutToday ? 'Workout done today. Nice work, keep the momentum going!' : "Let's make today count."}</p>
          <span className="goal-pill">
            <Icon name="target" size={16} /> Goal: {labelOf(GOALS, profile && profile.goal)}
          </span>
        </div>
        <Link to="/coach" className="btn btn-primary">
          <Icon name="sparkles" size={18} /> Ask AI Coach
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid grid-4">
        <StatCard label="Calories today" icon="flame" tone="tone-red" value={round(totals.calories).toLocaleString()} unit="kcal" target={targets.calories} color="var(--primary)" />
        <StatCard label="Protein" icon="bolt" tone="tone-purple" value={round(totals.protein)} unit="g" target={targets.protein} color="var(--purple)" />
        <StatCard label="Water intake" icon="droplet" tone="tone-blue" value={(data.waterMl / 1000).toFixed(2)} unit="L">
          <ProgressBar value={data.waterMl} max={targets.waterMl} color="var(--blue)" />
          <div className="flex-between">
            <span className="muted small">Target: {(targets.waterMl / 1000).toFixed(1)} L</span>
            <div className="water-controls">
              <button className="icon-btn" onClick={() => changeWater(-1)} disabled={data.waterMl === 0} aria-label="Remove a glass of water">
                <Icon name="minus" size={16} />
              </button>
              <button className="btn btn-sm btn-soft" onClick={() => changeWater(1)} aria-label="Add a glass of water">
                <Icon name="plus" size={14} /> Glass
              </button>
            </div>
          </div>
        </StatCard>
        <StatCard label="Workout streak" icon="zap" tone="tone-amber" value={data.streak} unit={data.streak === 1 ? 'day' : 'days'}>
          <span className="muted small">{data.totalWorkouts} workouts completed in total</span>
        </StatCard>
      </div>

      <div className="grid grid-3">
        {/* Today's workout */}
        <div className="card span-2">
          <div className="card-title">
            <div>
              <h3>Today's workout</h3>
              <p className="card-subtitle">{nextSession ? `${nextSession.planTitle} · ${nextSession.day}` : 'No active plan yet'}</p>
            </div>
            {nextSession && <span className="badge badge-primary">{nextSession.focus}</span>}
          </div>
          {nextSession ? (
            <>
              <ul className="exercise-list">
                {nextSession.exercises.slice(0, 6).map((e, i) => (
                  <li key={i}>
                    <strong>{e.name}</strong>
                    <span>
                      {e.sets} × {e.reps}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex mt-2 flex-wrap">
                <button
                  className="btn btn-primary"
                  onClick={() =>
                    setDialog({
                      type: 'workout',
                      initial: {
                        title: `${nextSession.day}: ${nextSession.focus}`,
                        exercises: nextSession.exercises,
                        plan: nextSession.planId,
                        dayIndex: nextSession.dayIndex,
                      },
                    })
                  }
                >
                  <Icon name="play" size={16} /> Start & log workout
                </button>
                <Link to="/workouts" className="btn btn-outline">
                  View plan
                </Link>
              </div>
            </>
          ) : (
            <EmptyState icon="🏋️" title="Create your workout plan" text="Generate an AI plan or choose a ready-made programme to see your daily workout here.">
              <Link to="/workouts" className="btn btn-primary">
                Go to Workout Planner
              </Link>
            </EmptyState>
          )}
        </div>

        {/* Quick actions */}
        <div className="card">
          <h3>Quick actions</h3>
          <div className="quick-actions mt-1">
            <button className="quick-action" onClick={() => setDialog({ type: 'meal' })}>
              <Icon name="utensils" size={18} /> Log meal
            </button>
            <button className="quick-action" onClick={() => setDialog({ type: 'workout', initial: {} })}>
              <Icon name="dumbbell" size={18} /> Log workout
            </button>
            <button className="quick-action" onClick={() => setDialog({ type: 'weight' })}>
              <Icon name="scale" size={18} /> Log weight
            </button>
            <button className="quick-action" onClick={() => navigate('/coach')}>
              <Icon name="sparkles" size={18} /> Ask AI
            </button>
            <button className="quick-action" onClick={() => navigate('/diet-plan')}>
              <Icon name="apple" size={18} /> Diet plan
            </button>
            <button className="quick-action" onClick={() => navigate('/progress')}>
              <Icon name="trending" size={18} /> Progress
            </button>
          </div>
          <div className="mt-2">
            <div className="macro-row-label">
              <span>Carbs</span>
              <span className="muted">
                {round(totals.carbs)} / {targets.carbs} g
              </span>
            </div>
            <ProgressBar value={totals.carbs} max={targets.carbs} color="var(--amber)" />
            <div className="macro-row-label mt-1">
              <span>Fat</span>
              <span className="muted">
                {round(totals.fat)} / {targets.fat} g
              </span>
            </div>
            <ProgressBar value={totals.fat} max={targets.fat} color="var(--green)" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-2">
        <div className="card">
          <div className="card-title">
            <div>
              <h3>Weekly activity</h3>
              <p className="card-subtitle">Minutes trained in the last 7 days</p>
            </div>
          </div>
          <div className="chart-box">
            <ResponsiveContainer>
              <BarChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis tickLine={false} axisLine={false} fontSize={12} width={32} allowDecimals={false} />
                <Tooltip cursor={{ fill: 'var(--surface-2)' }} formatter={(v) => [`${v} min`, 'Trained']} />
                <Bar dataKey="minutes" fill="#e11d48" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card">
          <div className="card-title">
            <div>
              <h3>Weight progress</h3>
              <p className="card-subtitle">Your recent weigh-ins ({units})</p>
            </div>
            <button className="btn btn-sm btn-outline" onClick={() => setDialog({ type: 'weight' })}>
              <Icon name="plus" size={14} /> Log
            </button>
          </div>
          {weightData.length > 1 ? (
            <div className="chart-box">
              <ResponsiveContainer>
                <LineChart data={weightData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                  <XAxis dataKey="date" tickLine={false} axisLine={false} fontSize={12} />
                  <YAxis domain={['dataMin - 2', 'dataMax + 2']} tickLine={false} axisLine={false} fontSize={12} width={40} />
                  <Tooltip formatter={(v) => [`${v} ${units}`, 'Weight']} />
                  <Line type="monotone" dataKey="weight" stroke="#2563eb" strokeWidth={3} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <EmptyState icon="⚖️" title="Not enough data yet" text="Log your weight on at least two different days to see the chart." />
          )}
        </div>
      </div>

      {dialog && dialog.type === 'workout' && <WorkoutLogger initial={dialog.initial} onClose={() => closeDialog(false)} onSaved={() => closeDialog(true)} />}
      {dialog && dialog.type === 'meal' && <MealForm onClose={() => closeDialog(false)} onSaved={() => closeDialog(true)} />}
      {dialog && dialog.type === 'weight' && <BodyForm onClose={() => closeDialog(false)} onSaved={() => closeDialog(true)} />}
    </div>
  );
}

export default Dashboard;
