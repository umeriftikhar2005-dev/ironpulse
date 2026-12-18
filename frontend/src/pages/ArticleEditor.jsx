import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import PageHeader from '../components/PageHeader';
import Icon from '../components/Icon';
import { PageLoader, ErrorBox, Spinner } from '../components/Loader';

const CATEGORIES = ['Training', 'Nutrition', 'Supplements', 'Protein', 'Health', 'Recovery', 'Lifestyle', 'Fitness Tips'];

// Create a new article (/articles/new) or edit an existing one (/articles/:id/edit)
function ArticleEditor() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const showToast = useToast();
  const [form, setForm] = useState({ title: '', category: 'Training', summary: '', content: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    api
      .get(`/articles/${id}`)
      .then(({ article }) => {
        if (!article.canEdit) setServerError('You can only edit your own articles.');
        setForm({ title: article.title, category: article.category, summary: article.summary, content: article.content });
      })
      .catch((err) => setServerError(err.message))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const setField = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (form.title.trim().length < 5) errs.title = 'Title must be at least 5 characters';
    if (form.summary.trim().length < 20) errs.summary = 'Summary must be at least 20 characters';
    if (form.summary.length > 300) errs.summary = 'Summary must be 300 characters or less';
    if (form.content.trim().length < 100) errs.content = 'Content must be at least 100 characters';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setSaving(true);
    try {
      const data = isEdit ? await api.put(`/articles/${id}`, form) : await api.post('/articles', form);
      showToast(isEdit ? 'Article updated' : 'Article published');
      navigate(`/articles/${data.article._id}`);
    } catch (err) {
      setServerError(err.message);
      setSaving(false);
    }
  }

  if (loading) return <PageLoader />;

  return (
    <div style={{ maxWidth: 820 }}>
      <Link to={isEdit ? `/articles/${id}` : '/articles'} className="btn btn-ghost btn-sm mb-2">
        <Icon name="chevronLeft" size={16} /> Back
      </Link>
      <PageHeader title={isEdit ? 'Edit article' : 'Write an article'} subtitle="Share workout, nutrition or recovery knowledge with the community." />
      <ErrorBox message={serverError} />

      <form className="card" onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="a-title">Title</label>
            <input id="a-title" name="title" className={`input ${errors.title ? 'invalid' : ''}`} value={form.title} onChange={setField} maxLength={140} />
            {errors.title && <span className="field-error">{errors.title}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="a-category">Category</label>
            <select id="a-category" name="category" className="input" value={form.category} onChange={setField}>
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="a-summary">
            Summary <span className="label-hint">({form.summary.length}/300)</span>
          </label>
          <textarea id="a-summary" name="summary" rows={2} className={`input ${errors.summary ? 'invalid' : ''}`} value={form.summary} onChange={setField} />
          {errors.summary && <span className="field-error">{errors.summary}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="a-content">Content</label>
          <textarea id="a-content" name="content" rows={16} className={`input ${errors.content ? 'invalid' : ''}`} value={form.content} onChange={setField} />
          <span className="muted small">Tip: leave a blank line between paragraphs, start a line with "## " for a heading and "- " for a bullet point.</span>
          {errors.content && <span className="field-error">{errors.content}</span>}
        </div>
        <div className="modal-actions">
          <Link to="/articles" className="btn btn-ghost">
            Cancel
          </Link>
          <button className="btn btn-primary" disabled={saving}>
            {saving ? <Spinner small /> : isEdit ? 'Save changes' : 'Publish article'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ArticleEditor;
