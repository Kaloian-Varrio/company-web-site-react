import { Link } from 'react-router-dom';
import { Sprout, ShoppingCart, Users, TrendingUp } from 'lucide-react';
import './Home.css';

export function Home() {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <h1 className="hero-title">Добре дошли в Свежа Градина</h1>
                    <p className="hero-subtitle">
                        Вашият идеален градински център за всички нужди
                    </p>
                    <div className="hero-buttons">
                        <Link to="/services" className="btn btn-primary">
                            Откройте услугите
                        </Link>
                        <Link to="/news" className="btn btn-secondary">
                            Последни новости
                        </Link>
                    </div>
                </div>
                <div className="hero-image">
                    <Sprout size={180} />
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <h2>Защо да изберете Свежа Градина?</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <ShoppingCart size={40} />
                        <h3>Широк избор</h3>
                        <p>
                            Голямо разнообразие от растения, цветя, инструменти и тор за всичките ваши градински нужди
                        </p>
                    </div>
                    <div className="feature-card">
                        <Users size={40} />
                        <h3>Професионален съвет</h3>
                        <p>
                            Нашият опитен персонал е винаги готов да помогне и да даде професионални съвети за вашия град
                        </p>
                    </div>
                    <div className="feature-card">
                        <TrendingUp size={40} />
                        <h3>Качество</h3>
                        <p>
                            Ние гарантираме най-високото качество на всичките наши продукти и услуги
                        </p>
                    </div>
                    <div className="feature-card">
                        <Sprout size={40} />
                        <h3>Еко-приятелски решения</h3>
                        <p>
                            Приоритизираме устойчивото земеделие и еко-приятелските решения за вашия град
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta">
                <h2>Готови ли сте да осъществите вашия градински сънят?</h2>
                <p>Посетете нас днес и открийте всичко, което имаме да предложим!</p>
                <Link to="/contacts" className="btn btn-primary btn-large">
                    Свяжете се с нас
                </Link>
            </section>
        </div>
    );
}
