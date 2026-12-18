import { useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Modal from './Modal';
import { Spinner } from './Loader';
import { todayStr, displayWeight, toKg } from '../utils';

const MEASUREMENTS = ['chest', 'waist', 'hips', 'arms', 'thighs'];

// Dialog to record weight, body fat and body measurements for a date.
function BodyForm({ initial = {}, onClose, onSaved }) {
  const { units } = useAuth();
  const showToast = useToast();
  const isEdit = Boolean(initial._id);
  const m = initial.measurements || {};

  const [form, setForm] = useState({
    date: initial.date || todayStr(),
    weight: initial.weight ? displayWeight(initial.weight, units) : '',
    bodyFat: initial.bodyFat || '',
    chest: m.chest || '',
    waist: m.waist || '',
    hips: m.hips || '',
    arms: m.arms || '',
    thighs: m.thighs || '',
    notes: initial.notes || '',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const setField = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    const hasMeasurement = MEASUREMENTS.some((k) => form[k] !== '');
    if (form.weight === '' && form.bodyFat === '' && !hasMeasurement) {
      return setError('Enter at least your weight, body fat or one measurement');
    }
    const kg = form.weight !== '' ? toKg(form.weight, units) : undefined;
    if (kg !== undefined && (kg < 30 || kg > 300)) return setError('Please enter a realistic weight');

    const body = { date: form.date, notes: form.notes };
    if (kg !== undefined) body.weight = kg;
    if (form.bodyFat !== '') body.bodyFat = Number(form.bodyFat);
    if (hasMeasurement) {
      body.measurements = {};
      MEASUREMENTS.forEach((k) => {
        if (form[k] !== '') body.measurements[k] = Number(form[k]);
      });
    }

    setSaving(true);
    setError('');
    try {
      if (isEdit) await api.put(`/progress/${initial._id}`, body);
      else await api.post('/progress', body);
      showToast('Body record saved');
      onSaved();
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <Modal title={isEdit ? 'Edit body record' : 'Log weight & measurements'} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        {error && <div className="alert alert-error">{error}</div>}
        <div className="form-row form-row-3">
          <div className="form-group">
            <label htmlFor="b-date">Date</label>
            <input id="b-date" name="date" type="date" className="input" value={form.date} max={todayStr()} onChange={setField} disabled={isEdit} />
          </div>
          <div className="form-group">
            <label htmlFor="b-weight">Weight ({units})</label>
            <input id="b-weight" name="weight" type="number" step="0.1" className="input" value={form.weight} onChange={setField} />
          </div>
          <div className="form-group">
            <label htmlFor="b-fat">Body fat (%)</label>
            <input id="b-fat" name="bodyFat" type="number" step="0.1" className="input" value={form.bodyFat} onChange={setField} />
          </div>
        </div>
        <label>
          Measurements <span className="label-hint">(cm, optional)</span>
        </label>
        <div className="form-row form-row-3 mt-1">
          {MEASUREMENTS.map((k) => (
            <div className="form-group" key={k}>
              <label htmlFor={`b-${k}`} style={{ textTransform: 'capitalize', fontWeight: 500 }}>
                {k}
              </label>
              <input id={`b-${k}`} name={k} type="number" step="0.1" className="input" value={form[k]} onChange={setField} />
            </div>
          ))}
        </div>
        <div className="form-group">
          <label htmlFor="b-notes">Notes (optional)</label>
          <input id="b-notes" name="notes" className="input" value={form.notes} onChange={setField} />
        </div>
        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" disabled={saving}>
            {saving ? <Spinner small /> : 'Save'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default BodyForm;
