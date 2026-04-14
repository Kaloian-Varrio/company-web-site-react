import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import { newsData } from '../data/news';
import './News.css';

export function News() {
    return (
        <div className="news-page">
            <div className="page-header">
                <h1>Новости</h1>
                <p>Последни новости и актуалности от Свежа Градина</p>
            </div>

            <div className="news-grid">
                {newsData.map((item) => (
                    <article key={item.id} className="news-card">
                        <div className="news-image">
                            <img src={item.image} alt={item.title} />
                            <span className="news-category">{item.category}</span>
                        </div>
                        <div className="news-content">
                            <div className="news-meta">
                                <Calendar size={16} />
                                <span>{new Date(item.date).toLocaleDateString('bg-BG')}</span>
                            </div>
                            <h3>{item.title}</h3>
                            <p>{item.excerpt}</p>
                            <Link to={`/news/${item.slug}`} className="read-more">
                                Прочетете още <ArrowRight size={16} />
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
