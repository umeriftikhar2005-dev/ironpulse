import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import PageHeader from '../components/PageHeader';
import Icon from '../components/Icon';
import { PageLoader, ErrorBox, EmptyState } from '../components/Loader';
import { formatDate } from '../utils';

// Each category gets its own cover colour
export const CATEGORY_COLORS = {
  Training: 'linear-gradient(135deg, #e11d48, #9f1239)',
  Nutrition: 'linear-gradient(135deg, #16a34a, #166534)',
  Supplements: 'linear-gradient(135deg, #7c3aed, #4c1d95)',
  Protein: 'linear-gradient(135deg, #ea580c, #9a3412)',
  Health: 'linear-gradient(135deg, #2563eb, #1e3a8a)',
  Recovery: 'linear-gradient(135deg, #0891b2, #155e75)',
  Lifestyle: 'linear-gradient(135deg, #db2777, #831843)',
  'Fitness Tips': 'linear-gradient(135deg, #ca8a04, #854d0e)',
};

function Articles() {
  const [searchParams] = useSearchParams();
  const [articles, setArticles] = useState(null);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [error, setError] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      const query = new URLSearchParams({ category, search }).toString();
      api
        .get(`/articles?${query}`)
        .then((data) => {
          setArticles(data.articles);
          setCategories(data.categories);
          setError('');
        })
        .catch((err) => setError(err.message));
    }, 250);
    return () => clearTimeout(timer);
  }, [category, search]);

  return (
    <div>
      <PageHeader title="News & Articles" subtitle="Workout guides, nutrition advice, fitness tips and recovery guides.">
        <Link to="/articles/new" className="btn btn-primary">
          <Icon name="edit" size={16} /> Write article
        </Link>
      </PageHeader>

      <div className="card filter-bar">
        <div className="input-group">
          <Icon name="search" size={18} />
          <input className="input" placeholder="Search articles…" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search articles" />
        </div>
        <div className="chips">
          {['All', ...categories].map((c) => (
            <button key={c} className={`chip ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <ErrorBox message={error} />
      {!articles && !error && <PageLoader />}
      {articles &&
        (articles.length === 0 ? (
          <div className="card">
            <EmptyState icon="📰" title="No articles found" text="Try another category or search term." />
          </div>
        ) : (
          <div className="grid grid-auto">
            {articles.map((a) => (
              <Link key={a._id} to={`/articles/${a._id}`} className="card article-card">
                <div className="article-cover" style={{ background: CATEGORY_COLORS[a.category] }}>
                  {a.category}
                </div>
                <div className="article-card-body">
                  <h3>{a.title}</h3>
                  <p>{a.summary}</p>
                  <div className="article-meta">
                    <span>{formatDate(a.publishedAt)}</span>
                    <span>· {a.readMins} min read</span>
                    <span>· {a.authorName}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ))}
    </div>
  );
}

export default Articles;
