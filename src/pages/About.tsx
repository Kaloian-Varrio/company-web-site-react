import { Users, Award, Heart } from 'lucide-react';
import './About.css';

export function About() {
    return (
        <div className="about-page">
            <div className="page-header">
                <h1>За Свежа Градина</h1>
                <p>Разберете нашата история и мисия</p>
            </div>

            <section className="about-intro">
                <h2>Нашата история</h2>
                <p>
                    Свежа Градина е основана през 2015 година с мисия да постави в хората
                    любов към земята и градинарството. През годините се превърна в един
                    от най-надеждните градински центрове в София.
                </p>
                <p>
                    Ние вярваме, че всеки човек може да има красив и продуктивен град,
                    независимо дали живее в апартамент или в къща. Нашата мисия е да
                    помогнем на всеки да осъществи своята градинска мечта.
                </p>
            </section>

            <section className="about-values">
                <h2>Нашите ценности</h2>
                <div className="values-grid">
                    <div className="value-card">
                        <Users size={50} />
                        <h3>Общност</h3>
                        <p>
                            Ние строим включваща общност на градинари и любители на природата
                        </p>
                    </div>
                    <div className="value-card">
                        <Award size={50} />
                        <h3>Качество</h3>
                        <p>
                            Ние не компрометираме качество. Всичко, което продаваме, е подбрано с грижа
                        </p>
                    </div>
                    <div className="value-card">
                        <Heart size={50} />
                        <h3>Устойчивост</h3>
                        <p>
                            Ние приоритизираме еко-приятелски решения и устойчиви практики
                        </p>
                    </div>
                </div>
            </section>

            <section className="about-team">
                <h2>Нашия път</h2>
                <div className="timeline">
                    <div className="timeline-item">
                        <div className="timeline-marker">2015</div>
                        <div className="timeline-content">
                            <h4>Основаване</h4>
                            <p>Свежа Градина е основана в малко къщице в центъра на София</p>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <div className="timeline-marker">2017</div>
                        <div className="timeline-content">
                            <h4>Разширение</h4>
                            <p>
                                Преместихме се в по-голямо място и добавихме оранжерийни услуги
                            </p>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <div className="timeline-marker">2020</div>
                        <div className="timeline-content">
                            <h4>Цифров трансформация</h4>
                            <p>Пуснахме нашия онлайн магазин и виртуална консултиране услуги</p>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <div className="timeline-marker">2026</div>
                        <div className="timeline-content">
                            <h4>Сегашност</h4>
                            <p>Служим на хиляди доволни клиенти по цялата България</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
