import {
    Flower2,
    Leaf,
    Droplet,
    Spade,
    Sprout,
    Zap,
} from 'lucide-react';
import './Services.css';

interface Service {
    icon: React.ReactNode;
    title: string;
    description: string;
}

export function Services() {
    const services: Service[] = [
        {
            icon: <Leaf size={40} />,
            title: 'Консултиране',
            description:
                'Получете професионални съветни от нашите експерти по всички аспекти на градинарството и озеленяването',
        },
        {
            icon: <Flower2 size={40} />,
            title: 'Избор на растения',
            description:
                'Намиране на перфектното растение за вашия град. Ние предлагаме широк избор от местни и экзотични видове',
        },
        {
            icon: <Droplet size={40} />,
            title: 'Система за оросяване',
            description:
                'Инсталация и поддръжка на системи за оросяване за ефикасен и здравословен град',
        },
        {
            icon: <Spade size={40} />,
            title: 'Градинска поддръжка',
            description:
                'Редовна поддръжка на вашия град, включително подрязване на тревата',
        },
        {
            icon: <Sprout size={40} />,
            title: 'Оранжерийни услуги',
            description:
                'Отглеждане на растения в контролирана среда, идеално за сезонни культури',
        },
        {
            icon: <Zap size={40} />,
            title: 'Устойчив дизайн',
            description:
                'Креативни градински дизайни, приоритизирани на устойчивост и эстетика',
        },
    ];

    return (
        <div className="services-page">
            <div className="page-header">
                <h1>Нашите услуги</h1>
                <p>Преугър професионални услуги за всичките ваши градински нужди</p>
            </div>

            <div className="services-grid">
                {services.map((service, index) => (
                    <div key={index} className="service-card">
                        <div className="service-icon">{service.icon}</div>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                    </div>
                ))}
            </div>

            <section className="service-cta">
                <h2>Нуждаете се от някоя от услугите?</h2>
                <p>
                    Свяжете се с нас днес, за да обсудим вашите нужди и да намерим перфектното решение
                </p>
                <button className="btn btn-primary btn-large">Поискайте оферта</button>
            </section>
        </div>
    );
}
