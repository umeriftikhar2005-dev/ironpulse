import { useEffect, useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/PageHeader';
import Icon from '../components/Icon';
import { PageLoader, ErrorBox, EmptyState } from '../components/Loader';
import { todayStr, addDays, shortDate, displayWeight } from '../utils';

// Monday of the week that contains dateStr
function weekStart(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  const diff = (d.getDay() + 6) % 7;
  return addDays(dateStr, -diff);
}

function currentStreak(workouts) {
  const days = new Set(workouts.map((w) => w.date));
  let day = days.has(todayStr()) ? todayStr() : addDays(todayStr(), -1);
  let streak = 0;
  while (days.has(day)) {
    streak++;
    day = addDays(day, -1);
  }
  return streak;
}

function bestStreak(workouts) {
  const dates = [...new Set(workouts.map((w) => w.date))].sort();
  let best = 0;
  let run = 0;
  dates.forEach((d, i) => {
    run = i > 0 && addDays(dates[i - 1], 1) === d ? run + 1 : 1;
    best = Math.max(best, run);
  });
  return best;
}

function ChartCard({ title, subtitle, children, empty }) {
  return (
    <div className="card">
      <div className="card-title">
        <div>
          <h3>{title}</h3>
          {subtitle && <p className="card-subtitle">{subtitle}</p>}
        </div>
      </div>
      {empty ? <EmptyState icon="📈" title="Not enough data yet" text={empty} /> : <div className="chart-box">{children}</div>}
    </div>
  );
}

function Progress() {
  const { units } = useAuth();
  const [workouts, setWorkouts] = useState(null);
  const [entries, setEntries] = useState([]);
  const [mealDays, setMealDays] = useState(0);
  const [exercise, setExercise] = useState('');
  const [error, setError] = useState('');

  function load() {
    const from = addDays(todayStr(), -60);
    Promise.all([api.get('/workouts'), api.get('/progress'), api.get(`/meals?from=${from}&to=${todayStr()}`)])
      .then(([w, p, m]) => {
        setWorkouts(w.workouts);
        setEntries(p.entries);
        setMealDays(new Set(m.meals.map((meal) => meal.date)).size);
      })
      .catch((err) => setError(err.message));
  }

  useEffect(load, []);

  if (error) return <ErrorBox message={error} onRetry={load} />;
  if (!workouts) return <PageLoader />;

  // --- Weight history ---
  const weights = entries.filter((e) => e.weight);
  const weightData = weights.map((e) => ({ date: shortDate(e.date), weight: displayWeight(e.weight, units) }));
  const weightChange = weights.length > 1 ? displayWeight(weights[weights.length - 1].weight - weights[0].weight, units) : 0;

  // --- Weekly workouts: last 8 weeks ---
  const thisWeek = weekStart(todayStr());
  const weeklyData = [];
  for (let i = 7; i >= 0; i--) {
    const start = addDays(thisWeek, -7 * i);
    const end = addDays(start, 6);
    const inWeek = workouts.filter((w) => w.date >= start && w.date <= end);
    weeklyData.push({
      week: shortDate(start),
      workouts: inWeek.length,
      minutes: inWeek.reduce((s, w) => s + (w.durationMin || 0), 0),
    });
  }

  // --- Monthly activity: last 6 months ---
  const monthlyData = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const inMonth = workouts.filter((w) => w.date.startsWith(key));
    monthlyData.push({
      month: d.toLocaleDateString(undefined, { month: 'short' }),
      workouts: inMonth.length,
      hours: Math.round((inMonth.reduce((s, w) => s + (w.durationMin || 0), 0) / 60) * 10) / 10,
    });
  }

  // --- Strength progress for one exercise ---
  const exerciseNames = [...new Set(workouts.flatMap((w) => w.exercises.filter((e) => e.weight > 0).map((e) => e.name)))].sort();
  const selected = exercise || exerciseNames[0] || '';
  const strengthData = workouts
    .filter((w) => w.exercises.some((e) => e.name === selected && e.weight > 0))
    .map((w) => ({
      date: w.date,
      weight: Math.max(...w.exercises.filter((e) => e.name === selected).map((e) => e.weight)),
    }))
    .sort((a, b) => (a.date < b.date ? -1 : 1))
    .map((p) => ({ date: shortDate(p.date), weight: displayWeight(p.weight, units) }));

  // --- Body measurements ---
  const measurementData = entries
    .filter((e) => e.measurements && (e.measurements.waist || e.measurements.chest || e.measurements.arms))
    .map((e) => ({ date: shortDate(e.date), waist: e.measurements.waist, chest: e.measurements.chest, arms: e.measurements.arms }));

  // --- Summary + achievements ---
  const thisMonthKey = todayStr().slice(0, 7);
  const streak = currentStreak(workouts);
  const longest = bestStreak(workouts);
  const totalMinutes = workouts.reduce((s, w) => s + (w.durationMin || 0), 0);

  const achievements = [
    { icon: '🎯', title: 'First step', text: 'Complete your first workout', done: workouts.length >= 1 },
    { icon: '💪', title: 'Getting serious', text: 'Complete 10 workouts', done: workouts.length >= 10 },
    { icon: '🏅', title: 'Iron regular', text: 'Complete 30 workouts', done: workouts.length >= 30 },
    { icon: '🔥', title: 'On fire', text: 'Reach a 3-day workout streak', done: longest >= 3 },
    { icon: '⚡', title: 'Unstoppable', text: 'Reach a 7-day workout streak', done: longest >= 7 },
    { icon: '⏱️', title: '10 hours strong', text: 'Train for 600 minutes in total', done: totalMinutes >= 600 },
    { icon: '🥗', title: 'Mindful eater', text: 'Log meals on 7 different days', done: mealDays >= 7 },
    { icon: '⚖️', title: 'Data driven', text: 'Log your weight 5 times', done: weights.length >= 5 },
  ];

  return (
    <div className="stack">
      <PageHeader title="Progress Analytics" subtitle="See how far you've come: weight, workouts, strength and body measurements." />

      <div className="grid grid-4">
        {[
          { label: 'Total workouts', value: workouts.length, icon: 'dumbbell', tone: 'tone-red' },
          { label: 'This month', value: workouts.filter((w) => w.date.startsWith(thisMonthKey)).length, icon: 'calendar', tone: 'tone-blue' },
          { label: 'Current streak', value: `${streak} d`, icon: 'zap', tone: 'tone-amber' },
          {
            label: 'Weight change',
            value: `${weightChange > 0 ? '+' : ''}${weightChange} ${units}`,
            icon: 'scale',
            tone: 'tone-green',
          },
        ].map((s) => (
          <div key={s.label} className="card stat-card">
            <div className="stat-top">
              <span className="stat-label">{s.label}</span>
              <span className={`stat-icon ${s.tone}`}>
                <Icon name={s.icon} size={19} />
              </span>
            </div>
            <div className="stat-value">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-2">
        <ChartCard title="Weight history" subtitle={`All weigh-ins (${units})`} empty={weightData.length < 2 && 'Log your weight on two or more days.'}>
          <ResponsiveContainer>
            <LineChart data={weightData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
              <XAxis dataKey="date" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis domain={['dataMin - 2', 'dataMax + 2']} fontSize={12} tickLine={false} axisLine={false} width={40} />
              <Tooltip formatter={(v) => [`${v} ${units}`, 'Weight']} />
              <Line type="monotone" dataKey="weight" stroke="#2563eb" strokeWidth={3} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Weekly workout statistics" subtitle="Workouts per week, last 8 weeks">
          <ResponsiveContainer>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
              <XAxis dataKey="week" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis allowDecimals={false} fontSize={12} tickLine={false} axisLine={false} width={30} />
              <Tooltip cursor={{ fill: 'var(--surface-2)' }} />
              <Bar dataKey="workouts" name="Workouts" fill="#e11d48" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Monthly activity" subtitle="Workouts and hours trained, last 6 months">
          <ResponsiveContainer>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
              <XAxis dataKey="month" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis allowDecimals={false} fontSize={12} tickLine={false} axisLine={false} width={30} />
              <Tooltip cursor={{ fill: 'var(--surface-2)' }} />
              <Legend />
              <Bar dataKey="workouts" name="Workouts" fill="#e11d48" radius={[6, 6, 0, 0]} />
              <Bar dataKey="hours" name="Hours" fill="#f59e0b" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <div className="card">
          <div className="card-title">
            <div>
              <h3>Strength progress</h3>
              <p className="card-subtitle">Heaviest set per session ({units})</p>
            </div>
            {exerciseNames.length > 0 && (
              <select className="input" style={{ width: 'auto', maxWidth: 200 }} value={selected} onChange={(e) => setExercise(e.target.value)} aria-label="Choose exercise">
                {exerciseNames.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            )}
          </div>
          {strengthData.length < 2 ? (
            <EmptyState icon="🏋️" title="Not enough data yet" text="Log the weight you lift for an exercise in two or more workouts." />
          ) : (
            <div className="chart-box">
              <ResponsiveContainer>
                <LineChart data={strengthData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                  <XAxis dataKey="date" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} width={40} />
                  <Tooltip formatter={(v) => [`${v} ${units}`, selected]} />
                  <Line type="monotone" dataKey="weight" stroke="#7c3aed" strokeWidth={3} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <ChartCard title="Body measurements" subtitle="Chest, waist and arms (cm)" empty={measurementData.length < 2 && 'Log measurements on two or more days in Track Record.'}>
          <ResponsiveContainer>
            <LineChart data={measurementData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
              <XAxis dataKey="date" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis fontSize={12} tickLine={false} axisLine={false} width={40} domain={['dataMin - 3', 'dataMax + 3']} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="chest" name="Chest" stroke="#e11d48" strokeWidth={2} connectNulls />
              <Line type="monotone" dataKey="waist" name="Waist" stroke="#2563eb" strokeWidth={2} connectNulls />
              <Line type="monotone" dataKey="arms" name="Arms" stroke="#16a34a" strokeWidth={2} connectNulls />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <div className="card">
          <div className="card-title">
            <div>
              <h3>Achievements</h3>
              <p className="card-subtitle">
                {achievements.filter((a) => a.done).length} of {achievements.length} unlocked
              </p>
            </div>
          </div>
          <div className="grid grid-2" style={{ gap: 10 }}>
            {achievements.map((a) => (
              <div key={a.title} className={`achievement ${a.done ? '' : 'locked'}`}>
                <div className="achievement-icon">{a.icon}</div>
                <div>
                  <strong>{a.title}</strong>
                  <span>{a.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Progress;
