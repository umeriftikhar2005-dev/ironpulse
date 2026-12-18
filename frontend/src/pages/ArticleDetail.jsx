import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import Icon from '../components/Icon';
import FormattedText from '../components/FormattedText';
import { PageLoader, ErrorBox } from '../components/Loader';
import { CATEGORY_COLORS } from './Articles';
import { formatDate } from '../utils';

function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const showToast = useToast();
  const [article, setArticle] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get(`/articles/${id}`)
      .then((data) => setArticle(data.article))
      .catch((err) => setError(err.message));
  }, [id]);

  async function handleDelete() {
    if (!window.confirm('Delete this article permanently?')) return;
    try {
      await api.del(`/articles/${id}`);
      showToast('Article deleted');
      navigate('/articles');
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  if (error) return <ErrorBox message={error} />;
  if (!article) return <PageLoader />;

  return (
    <article className="article-page">
      <Link to="/articles" className="btn btn-ghost btn-sm mb-2">
        <Icon name="chevronLeft" size={16} /> All articles
      </Link>
      <div className="article-hero" style={{ background: CATEGORY_COLORS[article.category] }}>
        <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', border: 'none' }}>
          {article.category}
        </span>
      </div>
      <h1>{article.title}</h1>
      <div className="flex-between mb-2">
        <p className="muted mb-0">
          By {article.authorName} · {formatDate(article.publishedAt)} · {article.readMins} min read
        </p>
        {article.canEdit && (
          <div className="flex">
            <Link to={`/articles/${id}/edit`} className="btn btn-sm btn-outline">
              <Icon name="edit" size={14} /> Edit
            </Link>
            <button className="btn btn-sm btn-ghost" onClick={handleDelete}>
              <Icon name="trash" size={14} /> Delete
            </button>
          </div>
        )}
      </div>
      <p style={{ fontSize: '1.1rem' }} className="muted">
        {article.summary}
      </p>
      <div className="card article-body">
        <FormattedText text={article.content} />
      </div>
    </article>
  );
}

export default ArticleDetail;
