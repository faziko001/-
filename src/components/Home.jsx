import { useState } from "react"
import "./home.css"   

function Home() {
  const [selectedTransport, setSelectedTransport] = useState("")
  const [selectedRoute, setSelectedRoute] = useState("")

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="header-top">
          <div className="container">
            <div className="header-top-content">
              <div className="contact-info">
                <span className="phone">📞 +998 (77) 777-77-77</span>
                <span>Круглосуточно 24/7</span>
              </div>
              <div className="user-actions">
                <span>Личный кабинет</span>
                <button className="login-btn">Войти</button>
              </div>
            </div>
          </div>
        </div>

        <div className="header-main">
          <div className="container">
            <div className="header-main-content">
              <div className="logo">
                <div className="logo-icon">🚛</div>
                <span className="logo-text">ЛОГИСТ</span>
              </div>

              <nav className="navigation">
                <a href="#" className="nav-link">
                  Главная
                </a>
                <a href="#" className="nav-link">
                  О нас
                </a>
                <a href="#" className="nav-link">
                  Услуги
                </a>
                <a href="#" className="nav-link">
                  Контакты
                </a>
              </nav>

              <div className="search-box">
                <input type="text" placeholder="Поиск..." className="search-input" />
                <button className="search-btn">🔍</button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Решения для практически
              <span className="highlight"> бесконечного числа</span>
              <br />
              задач в сфере логистики
            </h1>
            <p className="hero-description">
              Многие компании предоставляют большие и 20 городах и предоставляют России и Узбекистане
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary">Заказать</button>
              <button className="btn btn-secondary">Подробнее</button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2 className="section-title">О нас</h2>
              <p className="about-description">
                Мы - многопрофильная, многопрофильная международная компания которая предоставляет более чем в 20
                городах и более чем двадцать лет опыта работы.
              </p>
              <p className="about-description">
                Наша компания предоставляет большие и малые услуги логистики, которые помогают нашим клиентам достичь
                успеха.
              </p>
              <p className="director-name">Директор Ботир Каримов</p>
            </div>
            <div className="about-cards">
              <div className="office-card">
                <div className="office-avatar"></div>
                <h3>Москва</h3>
                <p>Региональный офис</p>
              </div>
              <div className="office-card">
                <div className="office-avatar1"></div>
                <h3>Ташкент</h3>
                <p>Главный офис</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <div className="container">
          <div className="services-header">
            <h2 className="section-title">Наши преимущества</h2>
            <div className="navigation-arrows">
              <button className="arrow-btn">←</button>
              <button className="arrow-btn">→</button>
            </div>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon"></div>
              <h3>Опыт в профессиональном</h3>
              <p>Многолетний опыт работы в сфере логистики и транспортировки грузов</p>
            </div>
            <div className="service-card">
              <div className="service-icon1"></div>
              <h3>Надежность и безопасность</h3>
              <p>Гарантируем сохранность и своевременную доставку ваших грузов</p>
            </div>
            <div className="service-card">
              <div className="service-icon2"></div>
              <h3>Запчасти авто</h3>
              <p>Полный спектр запчастей и технического обслуживания автопарка</p>
            </div>
            <div className="service-card">
              <div className="service-icon3"></div>
              <h3>Диспетчерское наблюдение</h3>
              <p>Круглосуточное отслеживание и контроль движения грузов</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq">
        <div className="container">
          <h2 className="section-title">Часто задаваемые вопросы</h2>

          <div className="faq-tabs">
            <button className="faq-tab active">Популярные</button>
            <button className="faq-tab">Доставка</button>
            <button className="faq-tab">Для клиентов</button>
          </div>

          <div className="faq-list">
            <div className="faq-item">
              <div className="faq-question">
                <span>Как подготовить посылку?</span>
                <span className="faq-toggle">+</span>
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">
                <span>Сколько дней идет в Узбекистан?</span>
                <span className="faq-toggle">+</span>
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">
                <span>Страхование на перевозку</span>
                <span className="faq-toggle">+</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="booking">
        <div className="booking-background"></div>
        <div className="container">
          <div className="booking-content">
            <div className="booking-info">
              <div className="discount-badge">Скидка 10%</div>
              <h2>При заказе до 31 декабря до 31 декабря 2024 г</h2>
            </div>

            <div className="booking-form">
              <div className="form-header">
                <h3>Калькулятор</h3>
                <button className="btn btn-primary">Заказать</button>
              </div>

              <div className="form-fields">
                <div className="form-field">
                  <label>Транспорт</label>
                  <select value={selectedTransport} onChange={(e) => setSelectedTransport(e.target.value)}>
                    <option value="">Выберите транспорт</option>
                    <option value="truck">Грузовик</option>
                    <option value="van">Фургон</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Маршрут</label>
                  <select value={selectedRoute} onChange={(e) => setSelectedRoute(e.target.value)}>
                    <option value="">Выберите маршрут</option>
                    <option value="moscow-tashkent">Москва - Ташкент</option>
                    <option value="spb-tashkent">СПб - Ташкент</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Груз</label>
                  <textarea placeholder="Описание груза"></textarea>
                </div>

                <div className="form-row">
                  <button className="form-btn">Вызвать Домой</button>
                  <button className="form-btn">Отправка Склад</button>
                </div>
              </div>

              <div className="form-footer">
                <div className="price-info">
                  <div className="price">12 500 000 UZS</div>
                  <div className="date">31.12.2023</div>
                </div>
                <button className="btn btn-primary">Оформить</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h2 className="section-title">Отзывы от компании</h2>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-avatar"></div>
                <div className="testimonial-info">
                  <h4>Фарход Ботиров</h4>
                  <div className="stars">⭐⭐⭐⭐⭐</div>
                </div>
              </div>
              <p>
                Уже работаю с этой компанией больше года. Всегда доставляют грузы вовремя, никаких проблем не возникало.
                Рекомендую!
              </p>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-avatar1"></div>
                <div className="testimonial-info">
                  <h4>Дмитрий Петрушенко</h4>
                  <div className="stars">⭐⭐⭐⭐⭐</div>
                </div>
              </div>
              <p>
                Отличный сервис! Быстро, надежно и по разумной цене. Особенно нравится возможность отслеживать груз
                онлайн.
              </p>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-avatar2"></div>
                <div className="testimonial-info">
                  <h4>Фатима Ахмедова</h4>
                  <div className="stars">⭐⭐⭐⭐⭐</div>
                </div>
              </div>
              <p>
                Профессиональная команда, всегда готовы помочь и проконсультировать. Пользуюсь их услугами уже несколько
                лет.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact">
        <div className="container">
          <div className="contact-content">
            <div className="contact-info">
              <h2 className="section-title">Наши контакты</h2>
              <div className="contact-details">
                <div className="contact-item">
                  <span className="contact-icon">📞</span>
                  <div>
                    <p>+998(77) 777-77-77</p>
                    <p>info@logistics.uz</p>
                  </div>
                </div>
              </div>
              <div className="social-links">
                <button className="social-btn">📘</button>
                <button className="social-btn">📷</button>
                <button className="social-btn">💬</button>
              </div>
            </div>

            <div className="contact-map">
              <div className="map-placeholder">📍 Карта будет здесь</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="logo">
                <div className="logo-icon">🚛</div>
                <span className="logo-text">ЛОГИСТ</span>
              </div>
              <p>Надежная логистическая компания</p>
            </div>

            <div className="footer-section">
              <h4>Услуги</h4>
              <ul>
                <li>
                  <a href="#">Грузоперевозки</a>
                </li>
                <li>
                  <a href="#">Складские услуги</a>
                </li>
                <li>
                  <a href="#">Экспресс доставка</a>
                </li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Компания</h4>
              <ul>
                <li>
                  <a href="#">О нас</a>
                </li>
                <li>
                  <a href="#">Вакансии</a>
                </li>
                <li>
                  <a href="#">Новости</a>
                </li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Контакты</h4>
              <p>+998(77) 777-77-77</p>
              <p>info@logistics.uz</p>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2024 Все права защищены</p>
            <div className="social-links">
              <button className="social-btn">📘</button>
              <button className="social-btn">📷</button>
              <button className="social-btn">💬</button>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Home
