import { Link } from 'react-router-dom';
import { Menu, X, Leaf } from 'lucide-react';
import { useState } from 'react';
import './Layout.css';

export function Layout({ children }: { children: React.ReactNode }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <div className="page-container">
            <nav className="navbar">
                <div className="navbar-content">
                    <Link to="/" className="navbar-brand" onClick={closeMenu}>
                        <Leaf size={28} />
                        <span>Свежа Градина</span>
                    </Link>

                    <button
                        className="menu-toggle"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle navigation"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
                        <li>
                            <Link to="/" onClick={closeMenu}>
                                Начало
                            </Link>
                        </li>
                        <li>
                            <Link to="/services" onClick={closeMenu}>
                                Услуги
                            </Link>
                        </li>
                        <li>
                            <Link to="/news" onClick={closeMenu}>
                                Новости
                            </Link>
                        </li>
                        <li>
                            <Link to="/about" onClick={closeMenu}>
                                За нас
                            </Link>
                        </li>
                        <li>
                            <Link to="/contacts" onClick={closeMenu}>
                                Контакти
                            </Link>
                        </li>
                    </ul>
                </div>
            </nav>

            <main className="main-content">{children}</main>

            <footer className="footer">
                <div className="footer-content">
                    <div className="footer-section">
                        <h4>Свежа Градина</h4>
                        <p>Градски център за всички ваши градински нужди</p>
                    </div>
                    <div className="footer-section">
                        <h4>Бързи връзки</h4>
                        <ul>
                            <li>
                                <Link to="/">Начало</Link>
                            </li>
                            <li>
                                <Link to="/services">Услуги</Link>
                            </li>
                            <li>
                                <Link to="/news">Новости</Link>
                            </li>
                            <li>
                                <Link to="/about">За нас</Link>
                            </li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h4>Контакти</h4>
                        <p>Телефон: +359 123 456 789</p>
                        <p>Email: info@svejagradina.bg</p>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2026 Свежа Градина. Всички права запазени.</p>
                </div>
            </footer>
        </div>
    );
}
