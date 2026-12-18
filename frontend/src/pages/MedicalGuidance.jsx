import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Icon from '../components/Icon';
import Accordion from '../components/Accordion';
import { specialists, concerns, emergencySigns, specialistById, concernCauses, emergencyNumbers } from '../data/medical';

// Content comes from the local data file frontend/src/data/medical.js.
// Group the concerns by body area for the dropdown (e.g. "Lower body": [Knee pain, Ankle injury])
const AREAS = [...new Set(concerns.map((c) => c.area))];

function SpecialistBadges({ ids }) {
  return (
    <div className="chips">
      {ids.map((id) => (
        <span key={id} className="badge badge-blue">
          {specialistById(id).name}
        </span>
      ))}
    </div>
  );
}

function SpecialistCard({ s }) {
  return (
    <div className="card specialist-card" style={{ borderTopColor: s.color }}>
      <span className="specialist-icon" style={{ background: s.color }}>
        <Icon name={s.icon} size={22} />
      </span>
      <h3 className="mb-0">{s.name}</h3>
      <p className="muted small mb-0">{s.focus}</p>
      <ul>
        {s.helps.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
    </div>
  );
}

function MedicalGuidance() {
  const [country, setCountry] = useState('Pakistan');
  const [concernId, setConcernId] = useState('');
  const [showSigns, setShowSigns] = useState(false);

  const selected = concerns.find((c) => c.id === concernId);

  return (
    <div className="medical-page">
      <PageHeader title="Medical Guidance" subtitle="Find out which healthcare professional may be right for common exercise-related concerns." />

      {/* A. Emergency warning */}
      <section className="emergency-box" aria-labelledby="emergency-title">
        <h2 id="emergency-title">
          <Icon name="alert" /> In an emergency, call for help immediately
        </h2>
        <p className="mb-0">
          <strong>Stop exercising straight away</strong> if you have chest pain, faint, struggle to breathe, or have a serious injury. Do not wait to see if
          symptoms pass.
        </p>
        <div className="flex flex-wrap mt-2">
          <label htmlFor="country" className="small">
            Your country
          </label>
          <select id="country" className="input" style={{ width: 'auto' }} value={country} onChange={(e) => setCountry(e.target.value)}>
            {Object.keys(emergencyNumbers).map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="emergency-numbers">
          {emergencyNumbers[country].map(([label, number]) => (
            <a key={label} href={`tel:${number}`} className="emergency-number">
              <Icon name="phone" size={16} />
              <span>{label}</span>
              <strong>{number}</strong>
            </a>
          ))}
        </div>
        <button className="btn btn-sm btn-outline" onClick={() => setShowSigns(!showSigns)} aria-expanded={showSigns}>
          {showSigns ? 'Hide' : 'Show'} emergency warning signs <Icon name="chevronDown" size={16} />
        </button>
        {showSigns && (
          <ul className="mt-1 mb-0">
            {emergencySigns.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        )}
      </section>

      {/* B. Find the right specialist */}
      <section className="card blue-card">
        <h2>Find the right specialist</h2>
        <p className="muted">Select your concern to see which type of healthcare professional may be a good starting point.</p>
        <label htmlFor="concern">Your concern</label>
        <select id="concern" className="input mt-1" value={concernId} onChange={(e) => setConcernId(e.target.value)}>
          <option value="">Select a health or exercise-related concern…</option>
          {AREAS.map((area) => (
            <optgroup key={area} label={area}>
              {concerns
                .filter((c) => c.area === area)
                .map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>

        {selected && (
          <div className="match-result">
            <div className="alert alert-info" style={{ display: 'block' }}>
              <strong>Suggested starting point:</strong> {selected.start}
            </div>
            <div className="grid grid-3">
              {selected.specialists.map((id) => (
                <SpecialistCard key={id} s={specialistById(id)} />
              ))}
            </div>
            <div className="red-flags">
              <h4>Seek urgent medical assessment if you have</h4>
              <ul className="mb-0">
                {selected.redFlags.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* C. Injury & concern directory */}
      <h2 className="section-title">Injury & concern directory</h2>
      <p className="section-desc">Tap a concern to read more about common causes, where to start and warning signs.</p>
      <div>
        {concerns.map((c) => (
          <Accordion key={c.id} className="blue-card" title={c.name} subtitle={c.area} badge={<span className="badge badge-blue">{c.specialists.length} specialists</span>}>
            <div className="concern-detail">
              <p className="mt-2">{c.about}</p>
              <h4>Common possible causes</h4>
              <ul>
                {(concernCauses[c.id] || []).map((cause) => (
                  <li key={cause}>{cause}</li>
                ))}
              </ul>
              <h4>Suggested starting point</h4>
              <p>{c.start}</p>
              <h4>Relevant specialists</h4>
              <SpecialistBadges ids={c.specialists} />
              <div className="red-flags">
                <h4>Warning signs: get urgent medical help</h4>
                <ul className="mb-0">
                  {c.redFlags.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Accordion>
        ))}
      </div>

      {/* D. Types of specialists */}
      <h2 className="section-title">Types of specialists</h2>
      <p className="section-desc">An overview of the healthcare professionals who commonly help with exercise-related concerns.</p>
      <div className="grid grid-3">
        {specialists.map((s) => (
          <SpecialistCard key={s.id} s={s} />
        ))}
      </div>

      {/* E. Disclaimer */}
      <div className="disclaimer">
        <strong>Medical disclaimer.</strong> This section provides general educational guidance only. It does not diagnose medical conditions and does not replace
        professional medical advice, diagnosis or treatment. Contact a qualified healthcare professional about any health concern. Emergency symptoms such as chest
        pain, fainting or severe breathlessness require immediate medical attention: call your local emergency number.
      </div>
    </div>
  );
}

export default MedicalGuidance;
