import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import './Contacts.css';

export function Contacts() {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        alert('Благодаря за вашето съобщение! Ще се свържем със вас скоро.');
    };

    return (
        <div className="contacts-page">
            <div className="page-header">
                <h1>Контакти</h1>
                <p>Свяжете се с нас за повече информация</p>
            </div>

            <div className="contacts-grid">
                <section className="contact-info">
                    <h2>Информация</h2>

                    <div className="info-item">
                        <Phone size={24} />
                        <div>
                            <h4>Телефон</h4>
                            <p>+359 123 456 789</p>
                            <p>с/п: пн-пт 9:00-18:00, сб-нд 9:00-14:00</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <Mail size={24} />
                        <div>
                            <h4>Email</h4>
                            <p>
                                <a href="mailto:info@svejagradina.bg">info@svejagradina.bg</a>
                            </p>
                            <p>
                                <a href="mailto:support@svejagradina.bg">support@svejagradina.bg</a>
                            </p>
                        </div>
                    </div>

                    <div className="info-item">
                        <MapPin size={24} />
                        <div>
                            <h4>Адрес</h4>
                            <p>бул. "Природа" 42</p>
                            <p>1000 София, България</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <Clock size={24} />
                        <div>
                            <h4>Работно време</h4>
                            <p>Понеделник - Петък: 9:00 - 18:00</p>
                            <p>Събота - Неделя: 9:00 - 14:00</p>
                        </div>
                    </div>
                </section>

                <section className="contact-form">
                    <h2>Свяжете се с нас</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Име</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                placeholder="Вашето име"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                placeholder="Вашия email"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="phone">Телефон</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                placeholder="Вашия телефон"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="subject">Тема</label>
                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                required
                                placeholder="Тема на съобщението"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Съобщение</label>
                            <textarea
                                id="message"
                                name="message"
                                required
                                placeholder="Вашето съобщение"
                                rows={5}
                            ></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary btn-large">
                            Изпрати съобщение
                        </button>
                    </form>
                </section>
            </div>

            <section className="map-section">
                <h2>Намерете нас на карта</h2>
                <div className="map-placeholder">
                    <p>
                        Прибрамо на сърцето на София! Посетете нас на
                        <strong> бул. "Природа" 42</strong>
                    </p>
                </div>
            </section>
        </div>
    );
}
