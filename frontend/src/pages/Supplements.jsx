import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Icon from '../components/Icon';
import Accordion from '../components/Accordion';
import SupplementArt from '../components/SupplementArt';
import { EmptyState } from '../components/Loader';
import { supplements, supplementDetails, suppCategories, proteinCompare } from '../data/supplements';

// Supplement information is stored in a local data file (frontend/src/data/supplements.js).
const GOAL_FILTERS = ['All', 'Muscle Gain', 'Strength', 'Recovery', 'General Health'];
const CATEGORY_BADGE = { Protein: 'badge-primary', Performance: 'badge-blue', 'Vitamins & Minerals': 'badge-amber', 'Fatty Acids': 'badge-green' };
const EVIDENCE_BADGE = { Strong: 'badge-green', Moderate: 'badge-amber', Limited: 'badge-red' };

function List({ items }) {
  return (
    <ul>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

function SupplementCard({ s }) {
  const details = supplementDetails[s.id];
  return (
    <article className="card supp-card">
      <div className="supp-art" style={{ background: `linear-gradient(160deg, ${s.color}1f, ${s.color}0a)` }}>
        <SupplementArt form={s.form} color={s.color} label={s.short} />
      </div>
      <div className="supp-body">
        <div className="chips">
          <span className={`badge ${CATEGORY_BADGE[s.category]}`}>{s.category}</span>
          {s.goals
            .filter((g) => g !== 'Weight Loss')
            .map((g) => (
              <span key={g} className="badge">
                {g}
              </span>
            ))}
        </div>
        <h3>{s.name}</h3>
        <p className="muted small mb-0">{s.purpose}</p>

        <p className="supp-section-title">Potential benefits</p>
        <List items={s.benefits.slice(0, 2)} />
        <p className="supp-section-title">Important precautions</p>
        <List items={s.precautions.slice(0, 2)} />
        <p className="supp-section-title">Who may consider learning more</p>
        <p className="small mb-0">{s.whoMay}</p>
        <div className="tip mt-1">
          <strong>Safety:</strong> {s.safety}
        </div>

        <div className="supp-more mt-1">
          <Accordion title="Benefits, precautions & safety">
            <div className="supp-body" style={{ padding: '12px 0 0' }}>
              <p className="supp-section-title">Scientific evidence overview</p>
              <div className="evidence">
                <span className={`badge ${EVIDENCE_BADGE[details.evidenceLevel]}`}>{details.evidenceLevel} evidence</span>
              </div>
              <p className="small mb-0">{details.evidence}</p>
              <p className="supp-section-title">All potential benefits</p>
              <List items={s.benefits} />
              <p className="supp-section-title">All precautions</p>
              <List items={s.precautions} />
              <p className="supp-section-title">Possible side effects</p>
              <List items={details.sideEffects} />
              <p className="supp-section-title">Allergies & interactions</p>
              <List items={details.interactions} />
              <p className="supp-section-title">Seek professional advice before use if you have</p>
              <List items={details.seekAdvice} />
            </div>
          </Accordion>
        </div>
      </div>
    </article>
  );
}

function Supplements() {
  const [category, setCategory] = useState('All');
  const [goal, setGoal] = useState('All');

  // Filtering happens in the browser, so the page never reloads
  const visible = supplements.filter(
    (s) => (category === 'All' || s.category === category) && (goal === 'All' || s.goals.includes(goal))
  );

  return (
    <div>
      <PageHeader title="Supplements & Protein Guide" subtitle="Plain-language, evidence-based information — including the limits and risks." />

      <div className="alert alert-warning">
        <span>
          <strong>Supplements are optional.</strong> Most people can meet their needs through food. Whether a supplement is suitable depends on your diet, health
          conditions, medications and goals. This guide is educational and does not give dosage advice. Speak to a doctor, pharmacist or registered dietitian before
          starting any supplement.
        </span>
      </div>

      <div className="card filter-bar">
        <div>
          <p className="filter-label">Category</p>
          <div className="chips">
            {['All', ...suppCategories].map((c) => (
              <button key={c} className={`chip ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="filter-label">Goal</p>
          <div className="chips">
            {GOAL_FILTERS.map((g) => (
              <button key={g} className={`chip chip-dark ${goal === g ? 'active' : ''}`} onClick={() => setGoal(g)}>
                {g}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="muted small">
        Showing {visible.length} of {supplements.length} supplements
      </p>
      {visible.length === 0 ? (
        <div className="card">
          <EmptyState icon="💊" title="No supplements match these filters" text="Try another category or goal.">
            <button
              className="btn btn-outline"
              onClick={() => {
                setCategory('All');
                setGoal('All');
              }}
            >
              Clear filters
            </button>
          </EmptyState>
        </div>
      ) : (
        <div className="supp-grid">
          {visible.map((s) => (
            <SupplementCard key={s.id} s={s} />
          ))}
        </div>
      )}

      {/* Protein powder comparison */}
      <div className="card mt-3">
        <div className="card-title">
          <div>
            <h2>Protein powder comparison</h2>
            <p className="card-subtitle">Typical characteristics; exact values depend on the brand, so always check the label.</p>
          </div>
        </div>
        <div className="table-wrap">
          <table className="table compare-table">
            <thead>
              <tr>
                <th>Attribute</th>
                {proteinCompare.cols.map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {proteinCompare.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td key={i}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 mb-0">
          <Link to="/articles?search=High-Protein Foods">
            Prefer food first? Read High-Protein Foods for Muscle Building <Icon name="arrowRight" size={14} />
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Supplements;
