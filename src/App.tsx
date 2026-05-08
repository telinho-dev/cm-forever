import { useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import { clubs, getClub, getClubsByCountry, getLeague, leagueSetups } from './setupData';

const startBackgrounds = [
  '/assets/backgrounds/santos1.png',
  '/assets/backgrounds/saopaulo1.png',
  '/assets/backgrounds/sportinglisbon1.png',
  '/assets/backgrounds/psg1.png',
  '/assets/backgrounds/realmadrid1.png',
];

type GameFrameProps = {
  title: string;
  children: ReactNode;
  previousTo?: string;
  nextTo?: string;
  bottomBackTo?: string;
  bottomNextTo?: string;
  backgroundUrl?: string;
};

function GameFrame({
  title,
  children,
  previousTo,
  nextTo,
  bottomBackTo,
  bottomNextTo,
  backgroundUrl,
}: GameFrameProps) {
  const gamePanelStyle = backgroundUrl
    ? ({ '--screen-background': `url("${backgroundUrl}")` } as CSSProperties)
    : undefined;

  return (
    <main className="page-shell">
      <section className="cm-screen" aria-label="Championship Manager inspired screen">
        <aside className="cm-sidebar">
          <div className="version-box">
            <span>Versão</span>
            <strong>3.9.60</strong>
          </div>

          <div className="nav-arrows">
            {previousTo ? (
              <Link to={previousTo}>&lt;&lt;&lt;</Link>
            ) : (
              <button type="button" disabled>
                &lt;&lt;&lt;
              </button>
            )}
            {nextTo ? (
              <Link to={nextTo}>&gt;&gt;&gt;</Link>
            ) : (
              <button type="button" disabled>
                &gt;&gt;&gt;
              </button>
            )}
          </div>

          <button className="side-button disabled" type="button" disabled>
            Adicionar Treinador
          </button>
          <Link className="side-button active" to="/">
            Recomeçar Jogo
          </Link>
          <button className="side-button active" type="button">
            Sair Jogo
          </button>
        </aside>

        <section
          className={backgroundUrl ? 'game-panel has-photo-background' : 'game-panel'}
          style={gamePanelStyle}
        >
          <header className="game-title">Championship Manager 2001/02</header>
          <div className="section-title">{title}</div>

          {children}

          <footer className="bottom-actions">
            {bottomBackTo ? (
              <Link className="bottom-button" to={bottomBackTo}>
                Atrás
              </Link>
            ) : (
              <button type="button" disabled>
                Atrás
              </button>
            )}
            {bottomNextTo ? (
              <Link className="bottom-button" to={bottomNextTo}>
                Seguinte
              </Link>
            ) : (
              <button type="button" disabled>
                Seguinte
              </button>
            )}
          </footer>
        </section>
      </section>
    </main>
  );
}

function App() {
  const backgroundUrl = useMemo(
    () => startBackgrounds[Math.floor(Math.random() * startBackgrounds.length)],
    [],
  );

  return (
    <GameFrame
      title="Preparar Jogo"
      nextTo="/new-game"
      bottomNextTo="/new-game"
      backgroundUrl={backgroundUrl}
    >
      <div className="menu-grid">
        <Link className="menu-button" to="/new-game">
          Iniciar Novo Jogo
        </Link>
        <button type="button">Jogo Início Rápido</button>
        <button type="button">Retomar Jogo Gravado</button>
        <button type="button">Apagar Jogo Gravado</button>
        <button type="button">Jogo em Rede</button>
        <Link className="menu-button" to="/settings">
          Definições do Jogo
        </Link>
        <button type="button">Quadro de Honra</button>
        <button type="button">Créditos do Jogo</button>
      </div>
    </GameFrame>
  );
}

export function NewGamePage() {
  return (
    <GameFrame
      title="Iniciar Novo Jogo"
      previousTo="/"
      nextTo="/select-clubs"
      bottomBackTo="/"
      bottomNextTo="/select-clubs"
    >
      <div className="new-game-panel">
        <div className="new-game-options">
          <div className="compact-field">
            <label htmlFor="start-date">Início</label>
            <select id="start-date" defaultValue="Julho 2001">
              <option>Julho 2001</option>
              <option>Janeiro 2002</option>
            </select>
          </div>
          <div className="compact-field">
            <label htmlFor="new-game-database">Base de dados</label>
            <select id="new-game-database" defaultValue="Máxima">
              <option>Pequena</option>
              <option>Média</option>
              <option>Máxima</option>
            </select>
          </div>
          <div className="compact-field">
            <label htmlFor="new-game-currency">Moeda</label>
            <select id="new-game-currency" defaultValue="Euro">
              <option>Euro</option>
              <option>Real</option>
              <option>Libra</option>
              <option>Dólar</option>
            </select>
          </div>
          <div className="compact-field">
            <label htmlFor="new-game-wages">Salários</label>
            <select id="new-game-wages" defaultValue="Mensais">
              <option>Semanais</option>
              <option>Mensais</option>
              <option>Anuais</option>
            </select>
          </div>
        </div>

        <div className="league-window">
          <div className="league-header">
            <span>País</span>
            <span>Liga principal</span>
            <span>Selected</span>
            <span>Background</span>
            <span>Divisões extra</span>
          </div>
          <div className="league-list" aria-label="Ligas disponíveis">
            {leagueSetups.map((league) => (
              <div className="league-row" key={league.country}>
                <span>{league.country}</span>
                <strong>{league.league}</strong>
                <label aria-label={`${league.country} selected`}>
                  <input
                    name={`${league.country}-mode`}
                    type="radio"
                    defaultChecked={league.mode === 'selected'}
                  />
                </label>
                <label aria-label={`${league.country} background`}>
                  <input
                    name={`${league.country}-mode`}
                    type="radio"
                    defaultChecked={league.mode === 'background'}
                  />
                </label>
                <label aria-label={`${league.country} divisões extra`}>
                  <input
                    type="checkbox"
                    defaultChecked={league.extraDivisions}
                    disabled={league.mode === 'background'}
                  />
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="league-summary">
          <span>Selected carrega a liga como jogável</span>
          <span>Divisões extra só disponível para ligas selected</span>
        </div>
      </div>
    </GameFrame>
  );
}

export function SettingsPage() {
  return (
    <GameFrame title="Definições do Jogo" previousTo="/" bottomBackTo="/">
      <div className="settings-modal" role="dialog" aria-labelledby="settings-modal-title">
        <div className="modal-title" id="settings-modal-title">
          Opções de Jogo
        </div>

        <div className="settings-content">
          <fieldset className="settings-group">
            <legend>Base de dados</legend>
            <label className="option-row">
              <input name="database-size" type="radio" />
              <span>Pequena</span>
            </label>
            <label className="option-row">
              <input name="database-size" type="radio" />
              <span>Média</span>
            </label>
            <label className="option-row">
              <input name="database-size" type="radio" defaultChecked />
              <span>Máxima</span>
            </label>
          </fieldset>

          <fieldset className="settings-group">
            <legend>Preferências</legend>
            <div className="compact-field">
              <label htmlFor="currency">Moeda</label>
              <select id="currency" defaultValue="Euro">
                <option>Euro</option>
                <option>Real</option>
                <option>Libra</option>
                <option>Dólar</option>
              </select>
            </div>
            <div className="compact-field">
              <label htmlFor="wages">Salários</label>
              <select id="wages" defaultValue="Mensais">
                <option>Semanais</option>
                <option>Mensais</option>
                <option>Anuais</option>
              </select>
            </div>
            <div className="compact-field">
              <label htmlFor="language">Idioma</label>
              <select id="language" defaultValue="Português">
                <option>Português</option>
                <option>English</option>
                <option>Español</option>
              </select>
            </div>
          </fieldset>

          <fieldset className="settings-group settings-wide">
            <legend>Geral</legend>
            <label className="option-row">
              <input type="checkbox" defaultChecked />
              <span>Gravar automaticamente</span>
            </label>
            <label className="option-row">
              <input type="checkbox" />
              <span>Comprimir jogos gravados</span>
            </label>
            <label className="option-row">
              <input type="checkbox" defaultChecked />
              <span>Usar ligas em segundo plano</span>
            </label>
            <label className="option-row">
              <input type="checkbox" defaultChecked />
              <span>Som ligado</span>
            </label>
          </fieldset>
        </div>

        <div className="modal-actions">
          <Link className="modal-button" to="/">
            OK
          </Link>
          <Link className="modal-button" to="/">
            Cancelar
          </Link>
        </div>
      </div>
    </GameFrame>
  );
}

export function SelectClubsPage() {
  const [selectedCountryId, setSelectedCountryId] = useState(leagueSetups[0].countryId);
  const selectedLeague = getLeague(selectedCountryId) ?? leagueSetups[0];
  const visibleClubs = getClubsByCountry(selectedLeague.countryId);
  const firstClub = visibleClubs[0];

  return (
    <GameFrame
      title="Selecionar Clube"
      previousTo="/new-game"
      nextTo={firstClub ? `/clubs/${firstClub.id}` : '/start-season'}
      bottomBackTo="/new-game"
      bottomNextTo={firstClub ? `/clubs/${firstClub.id}` : undefined}
    >
      <div className="club-select-panel">
        <div className="club-filter-bar">
          <div className="compact-field">
            <label htmlFor="country-filter">País</label>
            <select
              id="country-filter"
              value={selectedCountryId}
              onChange={(event) => setSelectedCountryId(event.target.value)}
            >
              {leagueSetups.map((league) => (
                <option key={league.countryId} value={league.countryId}>
                  {league.country}
                </option>
              ))}
            </select>
          </div>
          <div>
            <strong>{selectedLeague.league}</strong>
            <span>{selectedLeague.mode === 'selected' ? 'Liga jogável' : 'Liga background'}</span>
          </div>
        </div>

        <div className="club-table">
          <div className="club-table-header">
            <span>Clube</span>
            <span>Estádio</span>
            <span>Reputação</span>
          </div>
          <div className="club-table-body">
            {visibleClubs.map((club) => (
              <Link className="club-row" key={club.id} to={`/clubs/${club.id}`}>
                <span>{club.name}</span>
                <span>{club.stadium}</span>
                <strong>{club.reputation}</strong>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </GameFrame>
  );
}

export function ClubPage() {
  const { clubId } = useParams();
  const club = getClub(clubId);
  const league = club ? getLeague(club.countryId) : undefined;

  if (!club || !league) {
    return (
      <GameFrame title="Clube" previousTo="/select-clubs" bottomBackTo="/select-clubs">
        <div className="message-panel">
          <strong>Clube não encontrado.</strong>
          <Link className="modal-button" to="/select-clubs">
            Voltar
          </Link>
        </div>
      </GameFrame>
    );
  }

  return (
    <GameFrame
      title={club.name}
      previousTo="/select-clubs"
      nextTo={`/start-season?club=${club.id}`}
      bottomBackTo="/select-clubs"
      bottomNextTo={`/start-season?club=${club.id}`}
    >
      <div className="club-profile">
        <div className="club-profile-header">
          <div className="club-badge" aria-hidden="true">
            {club.name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h2>{club.name}</h2>
            <span>{league.country}</span>
          </div>
        </div>

        <div className="club-info-grid">
          <span>Divisão</span>
          <strong>{club.division}</strong>
          <span>Estádio</span>
          <strong>{club.stadium}</strong>
          <span>Cores</span>
          <strong>{club.colors}</strong>
          <span>Reputação</span>
          <strong>{club.reputation}</strong>
        </div>

        <div className="club-actions">
          <Link className="modal-button" to="/select-clubs">
            Outro clube
          </Link>
          <Link className="modal-button primary-action" to={`/start-season?club=${club.id}`}>
            Escolher clube
          </Link>
        </div>
      </div>
    </GameFrame>
  );
}

export function StartSeasonPage() {
  const [searchParams] = useSearchParams();
  const club = getClub(searchParams.get('club') ?? undefined) ?? clubs[0];
  const league = getLeague(club.countryId) ?? leagueSetups[0];

  return (
    <GameFrame
      title="Data de Início"
      previousTo={`/clubs/${club.id}`}
      nextTo={`/manager-setup?club=${club.id}`}
      bottomBackTo={`/clubs/${club.id}`}
      bottomNextTo={`/manager-setup?club=${club.id}`}
    >
      <div className="start-season-panel">
        <div className="modal-title">Começar temporada</div>
        <div className="start-season-content">
          <div className="club-mini-summary">
            <strong>{club.name}</strong>
            <span>
              {league.country} - {club.division}
            </span>
          </div>
          <div className="compact-field">
            <label htmlFor="season-start">Data de início</label>
            <select id="season-start" defaultValue={league.startDates[0]}>
              {league.startDates.map((startDate) => (
                <option key={startDate}>{startDate}</option>
              ))}
            </select>
          </div>
          <label className="option-row">
            <input type="checkbox" defaultChecked />
            <span>Gerar calendário completo</span>
          </label>
          <label className="option-row">
            <input type="checkbox" defaultChecked />
            <span>Criar treinador no clube escolhido</span>
          </label>
        </div>
        <div className="modal-actions">
          <Link className="modal-button" to={`/clubs/${club.id}`}>
            Cancelar
          </Link>
          <Link className="modal-button primary-action" to={`/manager-setup?club=${club.id}`}>
            Continuar
          </Link>
        </div>
      </div>
    </GameFrame>
  );
}

export function ManagerSetupPage() {
  const [searchParams] = useSearchParams();
  const club = getClub(searchParams.get('club') ?? undefined) ?? clubs[0];
  const league = getLeague(club.countryId) ?? leagueSetups[0];

  return (
    <GameFrame
      title="Adicionar Treinador"
      previousTo={`/start-season?club=${club.id}`}
      nextTo="/game"
      bottomBackTo={`/start-season?club=${club.id}`}
      bottomNextTo="/game"
    >
      <div className="manager-panel">
        <div className="modal-title">Detalhes do Treinador</div>
        <div className="manager-form">
          <div className="club-mini-summary">
            <strong>{club.name}</strong>
            <span>
              {league.country} - {club.division}
            </span>
          </div>

          <div className="field-row manager-field-row">
            <label htmlFor="manager-first-name">Nome</label>
            <input id="manager-first-name" defaultValue="João" />
          </div>

          <div className="field-row manager-field-row">
            <label htmlFor="manager-last-name">Sobrenome</label>
            <input id="manager-last-name" defaultValue="Treinador" />
          </div>

          <div className="field-row manager-field-row">
            <label htmlFor="manager-nationality">Nacionalidade</label>
            <select id="manager-nationality" defaultValue="Brasil">
              <option>Brasil</option>
              <option>Portugal</option>
              <option>Argentina</option>
              <option>Inglaterra</option>
              <option>Espanha</option>
              <option>Itália</option>
            </select>
          </div>
        </div>
        <div className="modal-actions">
          <Link className="modal-button" to={`/start-season?club=${club.id}`}>
            Voltar
          </Link>
          <Link className="modal-button primary-action" to="/game">
            Começar Jogo
          </Link>
        </div>
      </div>
    </GameFrame>
  );
}

export function GameCreatedPage() {
  return (
    <GameFrame title="Jogo Criado" nextTo="/" bottomBackTo="/">
      <div className="message-panel">
        <strong>Jogo criado.</strong>
        <span>Save inicial criado. Próximo passo: Inbox e botão Continuar.</span>
      </div>
    </GameFrame>
  );
}

export default App;
