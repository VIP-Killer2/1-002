
import { useState } from 'react';
import {
  Shield,
  Users,
  FileText,
  Newspaper,
  Clock,
  Menu,
  X,
  ChevronRight,
  LockKeyhole
} from 'lucide-react';

type Section = 'home' | 'roster' | 'documents' | 'news' | 'shifts';

const navigation = [
  { id: 'home', title: 'Головна', icon: Shield },
  { id: 'roster', title: 'Особовий склад', icon: Users },
  { id: 'documents', title: 'Документи ДБР', icon: FileText },
  { id: 'news', title: 'Новини та накази', icon: Newspaper },
  { id: 'shifts', title: 'Зміни', icon: Clock }
] as const;

export default function App() {
  const [section, setSection] = useState<Section>('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const currentPage = navigation.find(item => item.id === section);

  return (
    <main className="portal">
      <div className="background-overlay" />

      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">
            <Shield size={25} />
          </div>
          <div>
            <strong>ДЕРЖАВНЕ БЮРО РОЗСЛІДУВАНЬ</strong>
            <span>CHERNIHIV ROLEPLAY</span>
          </div>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Відкрити меню"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className="top-status">
          <span className="status-dot" />
          СИСТЕМА ПОРТАЛУ
        </div>
      </header>

      <div className="portal-layout">
        <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
          <div className="sidebar-heading">НАВІГАЦІЯ</div>

          {navigation.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={`nav-item ${section === item.id ? 'active' : ''}`}
                onClick={() => {
                  setSection(item.id);
                  setMenuOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.title}</span>
                <ChevronRight size={16} />
              </button>
            );
          })}

          <div className="sidebar-bottom">
            <LockKeyhole size={17} />
            <span>Захищений портал ДБР</span>
          </div>
        </aside>

        <section className="content">
          <div className="welcome-label">
            ОФІЦІЙНИЙ ПОРТАЛ • CHERNIHIV RP
          </div>

          <div className="page-heading">
            <div>
              <h1>
                {section === 'home'
                  ? 'Державне бюро розслідувань'
                  : currentPage?.title}
              </h1>
              <p>
                Єдина інформаційна система підрозділу ДБР Чернігова.
              </p>
            </div>

            <div className="date-label">CHERNIHIV • RP</div>
          </div>

          {section === 'home' && (
            <>
              <div className="hero-card">
                <div className="hero-content">
                  <span className="eyebrow">ДБР CHERNIHIV RP</span>
                  <h2>Законність. Порядок. Справедливість.</h2>
                  <p>
                    Офіційний портал для співробітників Державного
                    бюро розслідувань.
                  </p>
                  <button
                    className="primary-button"
                    onClick={() => setSection('documents')}
                  >
                    Переглянути документи
                    <ChevronRight size={18} />
                  </button>
                </div>
                <div className="hero-symbol">
                  <Shield size={105} strokeWidth={1} />
                </div>
              </div>

              <div className="section-title">РОЗДІЛИ ПОРТАЛУ</div>

              <div className="dashboard-grid">
                {navigation.slice(1).map(item => {
                  const Icon = item.icon;

                  return (
                    <button
                      className="dashboard-card"
                      key={item.id}
                      onClick={() => setSection(item.id)}
                    >
                      <div className="dashboard-icon">
                        <Icon size={23} />
                      </div>
                      <strong>{item.title}</strong>
                      <span>Перейти до розділу</span>
                      <ChevronRight className="card-arrow" size={18} />
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {section !== 'home' && (
            <div className="empty-section">
              <div className="empty-icon">
                {currentPage && <currentPage.icon size={35} />}
              </div>
              <h2>{currentPage?.title}</h2>
              <p>
                Розділ створено. Його функціональність буде додана
                наступними файлами.
              </p>
              <button
                className="primary-button"
                onClick={() => setSection('home')}
              >
                На головну
              </button>
            </div>
          )}

          <footer className="footer">
            <span>ДБР CHERNIHIV RP</span>
            <span>Інформаційна система підрозділу</span>
          </footer>
        </section>
      </div>
    </main>
  );
}
