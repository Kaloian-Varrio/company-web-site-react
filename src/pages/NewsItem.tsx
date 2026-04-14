import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, ArrowLeft } from 'lucide-react';
import { findNewsBySlug, newsData } from '../data/news';
import './NewsItem.css';

export function NewsItem() {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const newsItem = slug ? findNewsBySlug(slug) : undefined;

    if (!newsItem) {
        return (
            <div className="news-item-page">
                <button onClick={() => navigate(-1)} className="back-button">
                    <ArrowLeft size={20} />
                    Назад
                </button>
                <div className="not-found">
                    <h2>Новинката не е намерена</h2>
                    <p>Съжаляваме, но страницата, която търсите, не съществува.</p>
                    <Link to="/news" className="btn btn-primary">
                        Назад към новостите
                    </Link>
                </div>
            </div>
        );
    }

    // Get related news (other articles)
    const relatedNews = newsData
        .filter((item) => item.id !== newsItem.id)
        .slice(0, 3);

    return (
        <div className="news-item-page">
            <button onClick={() => navigate(-1)} className="back-button">
                <ArrowLeft size={20} />
                Назад
            </button>

            <article className="news-item-article">
                <header className="article-header">
                    <span className="article-category">{newsItem.category}</span>
                    <h1>{newsItem.title}</h1>
                    <div className="article-meta">
                        <Calendar size={18} />
                        <time dateTime={newsItem.date}>
                            {new Date(newsItem.date).toLocaleDateString('bg-BG', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                            })}
                        </time>
                    </div>
                </header>

                <figure className="article-image">
                    <img src={newsItem.image} alt={newsItem.title} />
                </figure>

                <div className="article-body">
                    <p>{newsItem.content}</p>
                </div>
            </article>

            {relatedNews.length > 0 && (
                <section className="related-news">
                    <h2>Связани новости</h2>
                    <div className="related-grid">
                        {relatedNews.map((item) => (
                            <Link key={item.id} to={`/news/${item.slug}`} className="related-card">
                                <img src={item.image} alt={item.title} />
                                <h4>{item.title}</h4>
                                <p>{item.excerpt}</p>
                            </Link>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
