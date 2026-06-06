import './App.css'

const benefits = [
  ['29 лет', 'опыт патентного поверенного'],
  ['2 часа', 'экспертная проверка по базам ФИПС'],
  ['1 день', 'закрепляем право на знак после подачи'],
  ['Fix', 'фиксированная цена без скрытых доплат'],
  ['100%', 'работа под ключ: от поиска до свидетельства'],
  ['Гарантии', 'обещания и условия фиксируем в договоре'],
]

const steps = [
  ['01', 'Заявка и консультация', 'Вы оставляете заявку — мы связываемся, разбираем бренд и отвечаем на первичные вопросы.'],
  ['02', 'Бесплатная проверка', 'Проверяем знак на уникальность по официальным базам, определяем шансы и риски регистрации.'],
  ['03', 'Договор и гарантии', 'Фиксируем цену, сроки, обязательства и гарантии без доплат и скрытых платежей.'],
  ['04', 'Подача в Роспатент', 'Готовим документы, подбираем классы МКТУ и закрепляем право на знак в течение 1 рабочего дня.'],
  ['05', 'Сопровождение', 'Ведём делопроизводство, отвечаем на уведомления, аргументируем позицию в спорных моментах.'],
  ['06', 'Свидетельство', 'Информируем о положительном решении и передаём свидетельство лично или почтой.'],
]

const plans = [
  {
    name: 'Стандартный',
    time: '6–10 месяцев',
    price: '35 000 ₽',
    accent: false,
  },
  {
    name: 'Ускоренный',
    time: '2–3 месяца',
    price: '75 000 ₽',
    accent: true,
  },
]

const features = [
  'Патентный поиск по официальным базам Роспатента',
  'Подбор классов МКТУ под вашу деятельность',
  'Составление и подача заявки в Роспатент',
  'Делопроизводство по товарному знаку',
  'Ответы на уведомления и защита позиции',
  'Выдача свидетельства лично или отправка почтой',
  'Гарантия регистрации по договору',
]

function Seal() {
  return (
    <svg className="seal" viewBox="0 0 220 220" aria-hidden="true">
      <circle cx="110" cy="110" r="92" />
      <circle cx="110" cy="110" r="62" />
      <path d="M110 48v124M48 110h124M66 66l88 88M154 66l-88 88" />
      <text x="110" y="116" textAnchor="middle">TM</text>
    </svg>
  )
}

function App() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#top">
          <span className="brand-mark">F</span>
          <span>Favicon</span>
        </a>
        <div className="nav-links">
          <a href="#check">Проверка</a>
          <a href="#process">Процесс</a>
          <a href="#pricing">Тарифы</a>
        </div>
        <a className="nav-cta" href="https://t.me/FaviconTM">@FaviconTM</a>
      </nav>

      <section className="hero section" id="top">
        <div className="hero-copy">
          <p className="eyebrow">регистрация товарного знака под ключ</p>
          <h1>Закрепим право на ваш бренд без скрытых платежей</h1>
          <p className="lead">
            Бесплатно проверим знак на уникальность, оценим риски по регламенту Роспатента
            и сопроводим регистрацию до свидетельства. Гарантии фиксируем в договоре.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="https://t.me/FaviconTM">Проверить знак бесплатно</a>
            <a className="button ghost" href="#pricing">Смотреть тарифы</a>
          </div>
          <div className="trust-row">
            <span>Опыт поверенного: <b>29 лет</b></span>
            <span>Отчёт: <b>за 2 часа</b></span>
            <span>Право на знак: <b>1 рабочий день</b></span>
          </div>
        </div>
        <div className="hero-card">
          <div className="card-glow" />
          <Seal />
          <div className="report-card">
            <span>Экспертный вывод</span>
            <strong>Можно регистрировать?</strong>
            <p>Отчёт с однозначным ответом, шансами и рисками до заключения договора.</p>
          </div>
          <div className="mini-card left">ФИПС / Роспатент</div>
          <div className="mini-card right">МКТУ / заявка</div>
        </div>
      </section>

      <section className="section benefits" id="check">
        <div className="section-head">
          <p className="eyebrow">6 причин работать с нами</p>
          <h2>Проверка до договора, понятная цена и юридическая опора на каждом шаге</h2>
        </div>
        <div className="benefit-grid">
          {benefits.map(([num, text]) => (
            <article key={num}>
              <strong>{num}</strong>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section check-block">
        <div className="check-panel">
          <p className="eyebrow">бесплатно до договора</p>
          <h2>Проверим ваш знак на уникальность за 2 часа</h2>
          <p>
            Ваш бренд проверяет специалист-патентовед по официальным базам ФИПС.
            По итогам вы получаете отчёт с прямым выводом: можно регистрировать знак или нет,
            какие есть конфликты и как повысить шансы.
          </p>
        </div>
        <div className="verdict">
          <span>Отчёт</span>
          <b>МОЖНО / НЕЛЬЗЯ</b>
          <small>регистрация · риски · рекомендации</small>
        </div>
      </section>

      <section className="section process" id="process">
        <div className="section-head centered">
          <p className="eyebrow">как мы работаем</p>
          <h2>От заявки до свидетельства — прозрачный маршрут</h2>
        </div>
        <div className="timeline">
          {steps.map(([num, title, text]) => (
            <article key={num}>
              <span>{num}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section pricing" id="pricing">
        <div className="section-head split">
          <div>
            <p className="eyebrow">тарифы</p>
            <h2>Фиксированная стоимость без доплат</h2>
          </div>
          <p>В оба тарифа входит полный цикл: поиск, МКТУ, заявка, делопроизводство, ответы на уведомления и гарантия регистрации.</p>
        </div>
        <div className="price-grid">
          {plans.map((plan) => (
            <article className={plan.accent ? 'plan accent' : 'plan'} key={plan.name}>
              <div className="plan-top">
                <h3>{plan.name}</h3>
                <span>{plan.time}</span>
              </div>
              <strong>{plan.price}</strong>
              <ul>
                {features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <a className={plan.accent ? 'button primary' : 'button ghost'} href="https://t.me/FaviconTM">Выбрать тариф</a>
            </article>
          ))}
        </div>
      </section>

      <section className="section start">
        <div>
          <p className="eyebrow">что нужно для начала</p>
          <h2>Пришлите реквизиты компании и название бренда</h2>
          <p>Мы составим договор, пришлём его на подпись и бесплатно проконсультируем по защите знака ещё до оплаты.</p>
        </div>
        <div className="contacts">
          <a href="tel:+79936158331">+7 993 615-83-31</a>
          <a href="https://t.me/FaviconTM">@FaviconTM</a>
          <a href="mailto:info@favicon24.ru">info@favicon24.ru</a>
          <span>Елена · консультирующий менеджер</span>
        </div>
      </section>

      <footer>
        <span>Favicon · товарные знаки</span>
        <span>Регистрация бренда с гарантией по договору</span>
      </footer>
    </main>
  )
}

export default App
