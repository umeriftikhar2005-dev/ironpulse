import { useState } from 'react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import Modal from './Modal';
import Icon from './Icon';
import { Spinner } from './Loader';
import { foods } from '../data/foods';
import { MEAL_TYPES, todayStr, round } from '../utils';

// Dialog to add or edit a meal entry.
// Users can pick a food from the built-in library (values are filled in for them) or type their own.
function MealForm({ initial = {}, onClose, onSaved }) {
  const showToast = useToast();
  const isEdit = Boolean(initial._id);

  const [form, setForm] = useState({
    date: initial.date || todayStr(),
    mealType: initial.mealType || 'breakfast',
    name: initial.name || '',
    quantity: initial.quantity || '',
    calories: initial.calories !== undefined ? initial.calories : '',
    protein: initial.protein !== undefined ? initial.protein : '',
    carbs: initial.carbs !== undefined ? initial.carbs : '',
    fat: initial.fat !== undefined ? initial.fat : '',
  });
  const [search, setSearch] = useState('');
  const [picked, setPicked] = useState(null);
  const [servings, setServings] = useState(1);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const setField = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Fill the form from a library food and a number of servings
  function applyFood(food, count) {
    const n = Number(count) || 1;
    setPicked(food);
    setServings(count);
    setForm({
      ...form,
      name: food.name,
      quantity: n === 1 ? food.serving : `${n} × ${food.serving}`,
      calories: round(food.kcal * n),
      protein: Math.round(food.p * n * 10) / 10,
      carbs: Math.round(food.c * n * 10) / 10,
      fat: Math.round(food.f * n * 10) / 10,
    });
  }

  const results = search.trim()
    ? foods.filter((f) => f.name.toLowerCase().includes(search.toLowerCase())).slice(0, 30)
    : foods.slice(0, 12);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) return setError('Food name is required');
    if (form.calories === '' || Number(form.calories) < 0) return setError('Calories must be 0 or more');
    if (['protein', 'carbs', 'fat'].some((k) => Number(form[k]) < 0)) return setError('Macros cannot be negative');

    setSaving(true);
    setError('');
    const body = {
      ...form,
      name: form.name.trim(),
      calories: Number(form.calories),
      protein: Number(form.protein) || 0,
      carbs: Number(form.carbs) || 0,
      fat: Number(form.fat) || 0,
    };
    try {
      if (isEdit) await api.put(`/meals/${initial._id}`, body);
      else await api.post('/meals', body);
      showToast(isEdit ? 'Meal updated' : 'Meal added');
      onSaved();
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <Modal title={isEdit ? 'Edit meal' : 'Add food'} onClose={onClose} wide>
      <form onSubmit={handleSubmit}>
        {error && <div className="alert alert-error">{error}</div>}

        {!isEdit && (
          <div className="form-group">
            <label htmlFor="food-search">Quick add from food library</label>
            <div className="input-group">
              <Icon name="search" size={18} />
              <input id="food-search" className="input" placeholder="Search e.g. chicken, roti, banana…" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <div className="food-picker">
              {results.map((f) => (
                <button type="button" key={f.id} className={`food-option ${picked && picked.id === f.id ? 'selected' : ''}`} onClick={() => applyFood(f, servings)}>
                  <span>
                    {f.emoji} {f.name} <span className="muted small">· {f.serving}</span>
                  </span>
                  <strong className="small">{f.kcal} kcal</strong>
                </button>
              ))}
              {results.length === 0 && <p className="muted small" style={{ padding: 12, margin: 0 }}>No match. Enter the food manually below.</p>}
            </div>
            {picked && (
              <div className="flex mt-1">
                <label htmlFor="servings" className="small">
                  Servings
                </label>
                <input id="servings" type="number" min="0.25" step="0.25" className="input" style={{ width: 100 }} value={servings} onChange={(e) => applyFood(picked, e.target.value)} />
              </div>
            )}
          </div>
        )}

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="m-type">Meal</label>
            <select id="m-type" name="mealType" className="input" value={form.mealType} onChange={setField}>
              {MEAL_TYPES.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="m-date">Date</label>
            <input id="m-date" name="date" type="date" className="input" value={form.date} onChange={setField} />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="m-name">Food name</label>
            <input id="m-name" name="name" className="input" value={form.name} onChange={setField} placeholder="e.g. Chicken biryani" />
          </div>
          <div className="form-group">
            <label htmlFor="m-qty">
              Quantity <span className="label-hint">(optional)</span>
            </label>
            <input id="m-qty" name="quantity" className="input" value={form.quantity} onChange={setField} placeholder="e.g. 1 plate" />
          </div>
        </div>
        <div className="form-row" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}>
          {[
            ['calories', 'Calories (kcal)'],
            ['protein', 'Protein (g)'],
            ['carbs', 'Carbs (g)'],
            ['fat', 'Fat (g)'],
          ].map(([key, label]) => (
            <div className="form-group" key={key}>
              <label htmlFor={`m-${key}`}>{label}</label>
              <input id={`m-${key}`} name={key} type="number" min="0" step="0.1" className="input" value={form[key]} onChange={setField} />
            </div>
          ))}
        </div>
        <p className="muted small">Library values are typical estimates and vary by recipe and brand.</p>

        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" disabled={saving}>
            {saving ? <Spinner small /> : isEdit ? 'Save changes' : 'Add meal'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default MealForm;
