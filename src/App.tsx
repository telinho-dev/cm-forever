import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router';

const productName = 'Open Manager ∞';
const setupStorageKey = 'open-manager.setup.v1';

const startBackgrounds = [
  '/assets/backgrounds/santos1.png',
  '/assets/backgrounds/saopaulo1.png',
  '/assets/backgrounds/sportinglisbon1.png',
  '/assets/backgrounds/psg1.png',
  '/assets/backgrounds/realmadrid1.png',
];

const introSplashes = [
  {
    id: 'open-manager',
    assetUrl: '/local/intro/open-manager.png',
    kicker: productName,
    title: 'Presents',
  },
  {
    id: 'community',
    assetUrl: '/local/intro/community.png',
    kicker: 'Community Edition',
    title: 'Football Management',
  },
  {
    id: 'fair-play',
    assetUrl: '/local/intro/fair-play.png',
    kicker: 'Fair Play',
    title: 'For Every Club',
  },
];

type HomeLocale = 'pt-BR' | 'en-US' | 'es';
type LeagueMode = 'none' | 'chosen' | 'background';

type FrameText = {
  ariaLabel: string;
  versionLabel: string;
  addManager: string;
  restartGame: string;
  exitGame: string;
  back: string;
  next: string;
};

type HomeText = FrameText & {
  screenTitle: string;
  startNewGame: string;
  quickStart: string;
  loadGame: string;
  deleteGame: string;
  networkGame: string;
  settings: string;
  hallOfFame: string;
  credits: string;
  internet: string;
};

type Club = {
  id: string;
  name: string;
  countryId: string;
  countryCode: string;
  division: string;
  stadium: string;
  colors: string;
  reputation: number;
};

type Country = {
  id: string;
  name: string;
  code: string;
  league: string;
  region: string;
  startDates: string[];
  clubs: Club[];
};

type SetupState = {
  leagueModes: Record<string, LeagueMode>;
  startDate: string;
  managerFirstName: string;
  managerLastName: string;
  nationality: string;
  selectedCountryId: string;
  selectedClubId: string;
};

type Player = {
  name: string;
  position: string;
  flag: string;
};

const defaultFrameText: FrameText = {
  ariaLabel: `${productName} inspired screen`,
  versionLabel: 'Versão',
  addManager: 'Adicionar Treinador',
  restartGame: 'Recomeçar Jogo',
  exitGame: 'Sair Jogo',
  back: 'Atrás',
  next: 'Seguinte',
};

const homeLocales: Record<HomeLocale, HomeText> = {
  'pt-BR': {
    ...defaultFrameText,
    screenTitle: 'Preparar Jogo',
    startNewGame: 'Iniciar Novo Jogo',
    quickStart: 'Jogo Início Rápido',
    loadGame: 'Retomar Jogo Gravado',
    deleteGame: 'Apagar Jogo Gravado',
    networkGame: 'Jogo em Rede',
    settings: 'Definições do Jogo',
    hallOfFame: 'Quadro de Honra',
    credits: 'Créditos do Jogo',
    internet: 'Páginas Internet',
  },
  'en-US': {
    ariaLabel: `${productName} inspired screen`,
    versionLabel: 'Version',
    addManager: 'Add Manager',
    restartGame: 'Restart Game',
    exitGame: 'Exit Game',
    back: 'Back',
    next: 'Next',
    screenTitle: 'Setup Game',
    startNewGame: 'Start New Game',
    quickStart: 'Quick Start Game',
    loadGame: 'Load Saved Game',
    deleteGame: 'Delete Saved Game',
    networkGame: 'Network Game',
    settings: 'Game Settings',
    hallOfFame: 'Hall of Fame',
    credits: 'Game Credits',
    internet: 'Internet Pages',
  },
  es: {
    ariaLabel: `Pantalla inspirada de ${productName}`,
    versionLabel: 'Versión',
    addManager: 'Añadir Mánager',
    restartGame: 'Reiniciar Partida',
    exitGame: 'Salir del Juego',
    back: 'Atrás',
    next: 'Siguiente',
    screenTitle: 'Preparar Partida',
    startNewGame: 'Iniciar Nueva Partida',
    quickStart: 'Partida Rápida',
    loadGame: 'Cargar Partida',
    deleteGame: 'Borrar Partida',
    networkGame: 'Partida en Red',
    settings: 'Opciones del Juego',
    hallOfFame: 'Salón de Honor',
    credits: 'Créditos del Juego',
    internet: 'Páginas Internet',
  },
};

const clubSeeds: Record<string, Array<[string, string, string, number, string]>> = {
  england: [
    ['Manchester United', 'Old Trafford', 'Vermelho / Branco', 96, 'Premier League'],
    ['Arsenal', 'Highbury', 'Vermelho / Branco', 94, 'Premier League'],
    ['Liverpool', 'Anfield', 'Vermelho', 93, 'Premier League'],
    ['Chelsea', 'Stamford Bridge', 'Azul', 90, 'Premier League'],
    ['Leeds United', 'Elland Road', 'Branco', 86, 'Premier League'],
    ['Newcastle United', "St James' Park", 'Preto / Branco', 84, 'Premier League'],
    ['Tottenham Hotspur', 'White Hart Lane', 'Branco / Azul', 83, 'Premier League'],
    ['Aston Villa', 'Villa Park', 'Vinho / Azul', 81, 'Premier League'],
    ['Everton', 'Goodison Park', 'Azul', 80, 'Premier League'],
    ['West Ham United', 'Upton Park', 'Vinho / Azul', 79, 'Premier League'],
    ['Blackburn Rovers', 'Ewood Park', 'Azul / Branco', 78, 'Premier League'],
    ['Sunderland', 'Stadium of Light', 'Vermelho / Branco', 77, 'Premier League'],
    ['Middlesbrough', 'Riverside Stadium', 'Vermelho', 76, 'Premier League'],
    ['Southampton', 'The Dell', 'Vermelho / Branco', 75, 'Premier League'],
    ['Derby County', 'Pride Park', 'Branco / Preto', 73, 'Premier League'],
    ['Fulham', 'Craven Cottage', 'Branco / Preto', 72, 'Premier League'],
    ['Bolton Wanderers', 'Reebok Stadium', 'Branco / Azul', 71, 'Premier League'],
    ['Charlton Athletic', 'The Valley', 'Vermelho', 70, 'Premier League'],
    ['Ipswich Town', 'Portman Road', 'Azul / Branco', 70, 'Premier League'],
    ['Leicester City', 'Filbert Street', 'Azul', 70, 'Premier League'],
  ],
  spain: [
    ['Real Madrid', 'Santiago Bernabéu', 'Branco', 98, 'La Liga'],
    ['Barcelona', 'Camp Nou', 'Azul / Grená', 97, 'La Liga'],
    ['Valencia', 'Mestalla', 'Branco / Preto', 92, 'La Liga'],
    ['Deportivo La Coruña', 'Riazor', 'Azul / Branco', 91, 'La Liga'],
    ['Atlético Madrid', 'Vicente Calderón', 'Vermelho / Branco', 89, 'La Liga'],
    ['Athletic Club', 'San Mamés', 'Vermelho / Branco', 84, 'La Liga'],
    ['Real Betis', 'Benito Villamarín', 'Verde / Branco', 82, 'La Liga'],
    ['Celta Vigo', 'Balaídos', 'Azul celeste', 82, 'La Liga'],
    ['Villarreal', 'El Madrigal', 'Amarelo', 81, 'La Liga'],
    ['Espanyol', 'Estadi Olímpic', 'Azul / Branco', 80, 'La Liga'],
    ['Real Sociedad', 'Anoeta', 'Azul / Branco', 80, 'La Liga'],
    ['Sevilla', 'Ramón Sánchez Pizjuán', 'Branco / Vermelho', 79, 'La Liga'],
    ['Málaga', 'La Rosaleda', 'Azul / Branco', 78, 'La Liga'],
    ['Mallorca', 'Son Moix', 'Vermelho / Preto', 78, 'La Liga'],
    ['Osasuna', 'El Sadar', 'Vermelho / Azul', 76, 'La Liga'],
    ['Rayo Vallecano', 'Vallecas', 'Branco / Vermelho', 75, 'La Liga'],
    ['Racing Santander', 'El Sardinero', 'Verde / Branco', 75, 'La Liga'],
    ['Real Zaragoza', 'La Romareda', 'Branco / Azul', 76, 'La Liga'],
    ['Valladolid', 'José Zorrilla', 'Roxo / Branco', 74, 'La Liga'],
    ['Las Palmas', 'Insular', 'Amarelo / Azul', 73, 'La Liga'],
  ],
  italy: [
    ['Juventus', 'Delle Alpi', 'Preto / Branco', 97, 'Série A'],
    ['Roma', 'Olímpico', 'Grená / Dourado', 95, 'Série A'],
    ['Lázio', 'Olímpico', 'Azul celeste', 94, 'Série A'],
    ['Milão', 'San Siro', 'Vermelho / Preto', 94, 'Série A'],
    ['Internazionale', 'San Siro', 'Azul / Preto', 93, 'Série A'],
    ['Parma', 'Ennio Tardini', 'Amarelo / Azul', 88, 'Série A'],
    ['Fiorentina', 'Artemio Franchi', 'Roxo', 86, 'Série A'],
    ['Atalanta', 'Atleti Azzurri', 'Azul / Preto', 81, 'Série A'],
    ['Bologna', "Renato Dall'Ara", 'Vermelho / Azul', 80, 'Série A'],
    ['Brescia', 'Mario Rigamonti', 'Azul / Branco', 79, 'Série A'],
    ['Chievo', 'Bentegodi', 'Amarelo / Azul', 79, 'Série A'],
    ['Fiorentina B', 'Comunale', 'Roxo / Branco', 76, 'Série A'],
    ['Lecce', 'Via del Mare', 'Amarelo / Vermelho', 77, 'Série A'],
    ['Perugia', 'Renato Curi', 'Vermelho / Branco', 78, 'Série A'],
    ['Piacenza', 'Leonardo Garilli', 'Vermelho / Branco', 76, 'Série A'],
    ['Torino', 'Delle Alpi', 'Grená', 79, 'Série A'],
    ['Udinese', 'Friuli', 'Preto / Branco', 82, 'Série A'],
    ['Venezia', 'Pier Luigi Penzo', 'Laranja / Verde', 75, 'Série A'],
    ['Verona', 'Bentegodi', 'Amarelo / Azul', 76, 'Série A'],
    ['Vicenza', 'Romeo Menti', 'Vermelho / Branco', 74, 'Série A'],
  ],
  germany: [
    ['Bayern München', 'Olympiastadion', 'Vermelho / Branco', 97, 'Bundesliga'],
    ['Borussia Dortmund', 'Westfalenstadion', 'Amarelo / Preto', 93, 'Bundesliga'],
    ['Bayer Leverkusen', 'BayArena', 'Vermelho / Preto', 90, 'Bundesliga'],
    ['Schalke 04', 'Arena AufSchalke', 'Azul / Branco', 88, 'Bundesliga'],
    ['Hamburger SV', 'Volksparkstadion', 'Branco / Azul', 84, 'Bundesliga'],
    ['Werder Bremen', 'Weserstadion', 'Verde / Branco', 84, 'Bundesliga'],
    ['Hertha Berlin', 'Olympiastadion', 'Azul / Branco', 82, 'Bundesliga'],
    ['Stuttgart', 'Gottlieb-Daimler', 'Vermelho / Branco', 81, 'Bundesliga'],
    ['Kaiserslautern', 'Fritz-Walter', 'Vermelho', 80, 'Bundesliga'],
    ['1860 München', 'Grünwalder', 'Azul / Branco', 78, 'Bundesliga'],
    ['Wolfsburg', 'VfL Stadion', 'Verde / Branco', 77, 'Bundesliga'],
    ['Freiburg', 'Dreisamstadion', 'Vermelho / Preto', 76, 'Bundesliga'],
    ['Hansa Rostock', 'Ostseestadion', 'Azul / Branco', 75, 'Bundesliga'],
    ['Köln', 'Müngersdorfer', 'Vermelho / Branco', 75, 'Bundesliga'],
    ['Nürnberg', 'Frankenstadion', 'Vermelho', 74, 'Bundesliga'],
    ['St. Pauli', 'Millerntor', 'Marrom / Branco', 73, 'Bundesliga'],
    ['Bochum', 'Ruhrstadion', 'Azul / Branco', 72, 'Bundesliga'],
    ['Eintracht Frankfurt', 'Waldstadion', 'Vermelho / Preto', 74, 'Bundesliga'],
    ['Mönchengladbach', 'Bökelberg', 'Verde / Branco', 76, 'Bundesliga'],
    ['Mainz', 'Bruchwegstadion', 'Vermelho / Branco', 70, 'Bundesliga'],
  ],
  france: [
    ['Lyon', 'Gerland', 'Branco / Azul', 91, 'Ligue 1'],
    ['Paris Saint-Germain', 'Parc des Princes', 'Azul / Vermelho', 90, 'Ligue 1'],
    ['Marseille', 'Vélodrome', 'Branco / Azul', 89, 'Ligue 1'],
    ['Monaco', 'Louis II', 'Vermelho / Branco', 88, 'Ligue 1'],
    ['Bordeaux', 'Parc Lescure', 'Azul marinho', 84, 'Ligue 1'],
    ['Nantes', 'La Beaujoire', 'Amarelo / Verde', 83, 'Ligue 1'],
    ['Lens', 'Bollaert', 'Sangue / Ouro', 82, 'Ligue 1'],
    ['Lille', 'Grimonprez-Jooris', 'Vermelho / Branco', 81, 'Ligue 1'],
    ['Auxerre', 'Abbé-Deschamps', 'Azul / Branco', 81, 'Ligue 1'],
    ['Rennes', 'Route de Lorient', 'Vermelho / Preto', 80, 'Ligue 1'],
    ['Sochaux', 'Bonal', 'Amarelo / Azul', 78, 'Ligue 1'],
    ['Saint-Étienne', 'Geoffroy-Guichard', 'Verde', 78, 'Ligue 1'],
    ['Strasbourg', 'Meinau', 'Azul / Branco', 77, 'Ligue 1'],
    ['Metz', 'Saint-Symphorien', 'Grená', 76, 'Ligue 1'],
    ['Montpellier', 'La Mosson', 'Azul / Laranja', 76, 'Ligue 1'],
    ['Nice', 'Ray', 'Vermelho / Preto', 75, 'Ligue 1'],
    ['Troyes', "Stade de l'Aube", 'Azul', 74, 'Ligue 1'],
    ['Bastia', 'Furiani', 'Azul', 74, 'Ligue 1'],
    ['Guingamp', 'Roudourou', 'Vermelho / Preto', 73, 'Ligue 1'],
    ['Sedan', 'Louis Dugauguez', 'Verde / Vermelho', 72, 'Ligue 1'],
  ],
  portugal: [
    ['Porto', 'Antas', 'Azul / Branco', 92, 'Primeira Liga'],
    ['Benfica', 'Luz', 'Vermelho / Branco', 91, 'Primeira Liga'],
    ['Sporting CP', 'José Alvalade', 'Verde / Branco', 90, 'Primeira Liga'],
    ['Boavista', 'Bessa', 'Xadrez / Preto', 84, 'Primeira Liga'],
    ['Braga', '1º de Maio', 'Vermelho / Branco', 80, 'Primeira Liga'],
    ['Vitória Guimarães', 'D. Afonso Henriques', 'Branco / Preto', 79, 'Primeira Liga'],
    ['Marítimo', 'Barreiros', 'Verde / Vermelho', 77, 'Primeira Liga'],
    ['Belenenses', 'Restelo', 'Azul', 77, 'Primeira Liga'],
    ['Académica', 'Cidade de Coimbra', 'Preto / Branco', 75, 'Primeira Liga'],
    ['Paços Ferreira', 'Mata Real', 'Amarelo / Verde', 74, 'Primeira Liga'],
    ['Gil Vicente', 'Cidade de Barcelos', 'Vermelho / Azul', 74, 'Primeira Liga'],
    ['Leiria', 'Dr. Magalhães Pessoa', 'Branco / Vermelho', 73, 'Primeira Liga'],
    ['Rio Ave', 'Arcos', 'Verde / Branco', 73, 'Primeira Liga'],
    ['Farense', 'São Luís', 'Preto / Branco', 72, 'Primeira Liga'],
    ['Salgueiros', 'Vidal Pinheiro', 'Vermelho', 72, 'Primeira Liga'],
    ['Campomaiorense', 'Capitão César Correia', 'Verde / Branco', 71, 'Primeira Liga'],
    ['Alverca', 'Complexo FC Alverca', 'Vermelho / Azul', 71, 'Primeira Liga'],
    ['Estrela Amadora', 'José Gomes', 'Vermelho / Verde', 70, 'Primeira Liga'],
    ['Varzim', 'Varzim SC', 'Preto / Branco', 70, 'Primeira Liga'],
    ['Aves', 'CD Aves', 'Vermelho / Branco', 69, 'Primeira Liga'],
  ],
  netherlands: [
    ['Ajax', 'Amsterdam ArenA', 'Vermelho / Branco', 93, 'Eredivisie'],
    ['PSV', 'Philips Stadion', 'Vermelho / Branco', 92, 'Eredivisie'],
    ['Feyenoord', 'De Kuip', 'Vermelho / Branco', 90, 'Eredivisie'],
    ['Heerenveen', 'Abe Lenstra', 'Azul / Branco', 82, 'Eredivisie'],
    ['Twente', 'Arke Stadion', 'Vermelho', 80, 'Eredivisie'],
    ['Vitesse', 'Gelredome', 'Amarelo / Preto', 80, 'Eredivisie'],
    ['AZ', 'Alkmaarderhout', 'Vermelho / Branco', 78, 'Eredivisie'],
    ['Utrecht', 'Galgenwaard', 'Vermelho / Branco', 78, 'Eredivisie'],
    ['Roda JC', 'Parkstad Limburg', 'Amarelo / Preto', 77, 'Eredivisie'],
    ['Groningen', 'Oosterpark', 'Verde / Branco', 75, 'Eredivisie'],
    ['NAC Breda', 'Rat Verlegh', 'Amarelo / Preto', 75, 'Eredivisie'],
    ['Sparta Rotterdam', 'Sparta Stadion', 'Vermelho / Branco', 74, 'Eredivisie'],
    ['Willem II', 'Koning Willem II', 'Vermelho / Azul', 74, 'Eredivisie'],
    ['NEC', 'Goffertstadion', 'Vermelho / Verde', 73, 'Eredivisie'],
    ['RKC Waalwijk', 'Mandemakers', 'Amarelo / Azul', 72, 'Eredivisie'],
    ['De Graafschap', 'Vijverberg', 'Azul / Branco', 72, 'Eredivisie'],
    ['Fortuna Sittard', 'Wagner & Partners', 'Verde / Amarelo', 71, 'Eredivisie'],
    ['Excelsior', 'Woudestein', 'Preto / Vermelho', 70, 'Eredivisie'],
    ['Heracles', 'Polman Stadion', 'Preto / Branco', 70, 'Eredivisie'],
    ['ADO Den Haag', 'Zuiderpark', 'Verde / Amarelo', 71, 'Eredivisie'],
  ],
  brazil: [
    ['São Paulo', 'Morumbi', 'Vermelho / Branco / Preto', 91, 'Série A'],
    ['Santos', 'Vila Belmiro', 'Branco / Preto', 90, 'Série A'],
    ['Corinthians', 'Pacaembu', 'Preto / Branco', 90, 'Série A'],
    ['Palmeiras', 'Parque Antarctica', 'Verde / Branco', 89, 'Série A'],
    ['Flamengo', 'Maracanã', 'Vermelho / Preto', 90, 'Série A'],
    ['Vasco', 'São Januário', 'Preto / Branco', 88, 'Série A'],
    ['Fluminense', 'Maracanã', 'Grená / Verde / Branco', 86, 'Série A'],
    ['Botafogo', 'Caio Martins', 'Preto / Branco', 85, 'Série A'],
    ['Cruzeiro', 'Mineirão', 'Azul / Branco', 88, 'Série A'],
    ['Atlético Mineiro', 'Mineirão', 'Preto / Branco', 86, 'Série A'],
    ['Internacional', 'Beira-Rio', 'Vermelho / Branco', 86, 'Série A'],
    ['Grêmio', 'Olímpico', 'Azul / Preto / Branco', 86, 'Série A'],
    ['Athletico Paranaense', 'Arena da Baixada', 'Vermelho / Preto', 82, 'Série A'],
    ['Coritiba', 'Couto Pereira', 'Verde / Branco', 80, 'Série A'],
    ['Bahia', 'Fonte Nova', 'Azul / Vermelho / Branco', 79, 'Série A'],
    ['Vitória', 'Barradão', 'Vermelho / Preto', 78, 'Série A'],
    ['Sport', 'Ilha do Retiro', 'Vermelho / Preto', 78, 'Série A'],
    ['Goiás', 'Serra Dourada', 'Verde / Branco', 77, 'Série A'],
    ['Ponte Preta', 'Moisés Lucarelli', 'Preto / Branco', 76, 'Série A'],
    ['Guarani', 'Brinco de Ouro', 'Verde / Branco', 75, 'Série A'],
  ],
  argentina: [
    ['Boca Juniors', 'La Bombonera', 'Azul / Amarelo', 93, 'Primera División'],
    ['River Plate', 'Monumental', 'Branco / Vermelho', 92, 'Primera División'],
    ['Independiente', 'Doble Visera', 'Vermelho', 88, 'Primera División'],
    ['Racing Club', 'Cilindro', 'Azul celeste / Branco', 87, 'Primera División'],
    ['San Lorenzo', 'Nuevo Gasómetro', 'Azul / Vermelho', 86, 'Primera División'],
    ['Vélez Sarsfield', 'José Amalfitani', 'Branco / Azul', 84, 'Primera División'],
    ['Estudiantes', 'Jorge Luis Hirschi', 'Vermelho / Branco', 82, 'Primera División'],
    ['Newell’s Old Boys', 'Coloso del Parque', 'Vermelho / Preto', 82, 'Primera División'],
    ['Rosario Central', 'Gigante de Arroyito', 'Azul / Amarelo', 81, 'Primera División'],
    ['Huracán', 'Tomás Ducó', 'Branco / Vermelho', 78, 'Primera División'],
    ['Lanús', 'La Fortaleza', 'Grená', 78, 'Primera División'],
    ['Argentinos Juniors', 'Diego Maradona', 'Vermelho', 77, 'Primera División'],
    ['Gimnasia LP', 'Juan Carmelo Zerillo', 'Azul / Branco', 77, 'Primera División'],
    ['Colón', 'Cementerio de los Elefantes', 'Vermelho / Preto', 76, 'Primera División'],
    ['Unión', '15 de Abril', 'Vermelho / Branco', 75, 'Primera División'],
    ['Talleres', 'Chateau Carreras', 'Azul / Branco', 75, 'Primera División'],
    ['Belgrano', 'Gigante de Alberdi', 'Azul celeste', 74, 'Primera División'],
    ['Banfield', 'Florencio Sola', 'Verde / Branco', 74, 'Primera División'],
    ['Quilmes', 'Centenario', 'Branco / Azul', 73, 'Primera División'],
    ['Chacarita Juniors', 'Chacarita', 'Vermelho / Preto / Branco', 72, 'Primera División'],
  ],
  belgium: [
    ['Anderlecht', 'Constant Vanden Stock', 'Roxo / Branco', 88, 'Jupiler League'],
    ['Club Brugge', 'Jan Breydel', 'Azul / Preto', 86, 'Jupiler League'],
    ['Standard Liège', 'Sclessin', 'Vermelho / Branco', 84, 'Jupiler League'],
    ['Genk', 'Fenixstadion', 'Azul / Branco', 82, 'Jupiler League'],
    ['Gent', 'Jules Ottenstadion', 'Azul / Branco', 80, 'Jupiler League'],
    ['Antwerp', 'Bosuilstadion', 'Vermelho / Branco', 78, 'Jupiler League'],
    ['Beerschot', 'Olympisch Stadion', 'Roxo / Branco', 77, 'Jupiler League'],
    ['Charleroi', 'Pays de Charleroi', 'Preto / Branco', 76, 'Jupiler League'],
    ['Lierse', 'Herman Vanderpoorten', 'Amarelo / Preto', 76, 'Jupiler League'],
    ['Lokeren', 'Daknamstadion', 'Amarelo / Preto', 75, 'Jupiler League'],
    ['Mechelen', 'Achter de Kazerne', 'Amarelo / Vermelho', 75, 'Jupiler League'],
    ['Mouscron', 'Le Canonnier', 'Vermelho / Branco', 74, 'Jupiler League'],
    ['Sint-Truiden', 'Stayen', 'Amarelo / Azul', 74, 'Jupiler League'],
    ['Westerlo', 'Het Kuipje', 'Amarelo / Azul', 73, 'Jupiler League'],
    ['Cercle Brugge', 'Jan Breydel', 'Verde / Preto', 73, 'Jupiler League'],
    ['Beveren', 'Freethiel', 'Amarelo / Azul', 72, 'Jupiler League'],
    ['Kortrijk', 'Guldensporen', 'Vermelho / Branco', 72, 'Jupiler League'],
    ['OH Leuven', 'Den Dreef', 'Branco / Preto', 71, 'Jupiler League'],
    ['RWD Molenbeek', 'Edmond Machtens', 'Vermelho / Preto', 71, 'Jupiler League'],
    ['La Louvière', 'Tivoli', 'Verde / Branco', 70, 'Jupiler League'],
  ],
};

const countryMeta = [
  ['england', 'Inglaterra', 'ING', 'Premier League', 'EUR', ['Julho 2001', 'Agosto 2001']],
  ['spain', 'Espanha', 'ESP', 'La Liga', 'EUR', ['Julho 2001', 'Agosto 2001']],
  ['italy', 'Itália', 'ITA', 'Série A', 'EUR', ['Itália 01/02', 'Julho 2001']],
  ['germany', 'Alemanha', 'ALE', 'Bundesliga', 'EUR', ['Julho 2001', 'Agosto 2001']],
  ['france', 'França', 'FRA', 'Ligue 1', 'EUR', ['Julho 2001', 'Agosto 2001']],
  ['portugal', 'Portugal', 'POR', 'Primeira Liga', 'EUR', ['Julho 2001', 'Agosto 2001']],
  ['netherlands', 'Holanda', 'HOL', 'Eredivisie', 'EUR', ['Julho 2001', 'Agosto 2001']],
  ['brazil', 'Brasil', 'BRA', 'Série A', 'AMS', ['Brasil 2002', 'Julho 2001']],
  ['argentina', 'Argentina', 'ARG', 'Primera División', 'AMS', ['Julho 2001', 'Janeiro 2002']],
  ['belgium', 'Bélgica', 'BEL', 'Jupiler League', 'EUR', ['Julho 2001', 'Agosto 2001']],
] as const;

const countries: Country[] = countryMeta.map(([id, name, code, league, region, startDates]) => ({
  id,
  name,
  code,
  league,
  region,
  startDates: [...startDates],
  clubs: clubSeeds[id].map(([clubName, stadium, colors, reputation, division]) => ({
    id: `${id}-${clubName
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')}`,
    name: clubName,
    countryId: id,
    countryCode: code,
    division,
    stadium,
    colors,
    reputation,
  })),
}));

const nationalities = [
  ['Brasileiro', 'AMS'],
  ['Argentino', 'AMS'],
  ['Italiano', 'EUR'],
  ['Inglês', 'EUR'],
  ['Espanhol', 'EUR'],
  ['Alemão', 'EUR'],
  ['Francês', 'EUR'],
  ['Português', 'EUR'],
  ['Holandês', 'EUR'],
  ['Belga', 'EUR'],
] as const;

const defaultLeagueModes = countries.reduce<Record<string, LeagueMode>>((modes, country) => {
  modes[country.id] =
    country.id === 'italy' ? 'chosen' : country.id === 'brazil' ? 'background' : 'none';
  return modes;
}, {});

const defaultSetup: SetupState = {
  leagueModes: defaultLeagueModes,
  startDate: 'Itália 01/02',
  managerFirstName: '',
  managerLastName: '',
  nationality: 'Brasileiro',
  selectedCountryId: 'italy',
  selectedClubId: 'italy-roma',
};

function getHomeLocale(locale: string | null): HomeLocale {
  if (locale === 'en-US' || locale === 'es') {
    return locale;
  }

  return 'pt-BR';
}

function getLocaleSearch(locale: HomeLocale) {
  return locale === 'pt-BR' ? '' : `?lang=${locale}`;
}

function getLocalizedPath(path: string, locale: HomeLocale) {
  return `${path}${getLocaleSearch(locale)}`;
}

function getCountry(countryId: string) {
  return countries.find((country) => country.id === countryId) ?? countries[0];
}

function getClub(clubId: string) {
  return (
    countries.flatMap((country) => country.clubs).find((club) => club.id === clubId) ??
    countries[0].clubs[0]
  );
}

function getManagerName(setup: SetupState) {
  const fullName = `${setup.managerFirstName.trim()} ${setup.managerLastName.trim()}`.trim();
  return fullName || 'Treinador';
}

function getActiveCountries(setup: SetupState) {
  return countries.filter((country) => setup.leagueModes[country.id] !== 'none');
}

function normalizeSetup(setup: SetupState): SetupState {
  const activeCountries = getActiveCountries(setup);
  const selectedCountry = activeCountries.some((country) => country.id === setup.selectedCountryId)
    ? getCountry(setup.selectedCountryId)
    : activeCountries[0] ?? getCountry('italy');
  const selectedClub = selectedCountry.clubs.some((club) => club.id === setup.selectedClubId)
    ? getClub(setup.selectedClubId)
    : selectedCountry.clubs[0];
  const startDates = activeCountries.flatMap((country) => country.startDates);
  const startDate = startDates.includes(setup.startDate)
    ? setup.startDate
    : startDates[0] ?? defaultSetup.startDate;

  return {
    ...setup,
    selectedCountryId: selectedCountry.id,
    selectedClubId: selectedClub.id,
    startDate,
  };
}

function loadSetup() {
  if (typeof window === 'undefined') {
    return defaultSetup;
  }

  try {
    const storedSetup = window.localStorage.getItem(setupStorageKey);
    if (!storedSetup) {
      return defaultSetup;
    }

    return normalizeSetup({
      ...defaultSetup,
      ...JSON.parse(storedSetup),
      leagueModes: {
        ...defaultSetup.leagueModes,
        ...JSON.parse(storedSetup).leagueModes,
      },
    });
  } catch {
    return defaultSetup;
  }
}

function useSetupState() {
  const [setup, setSetup] = useState<SetupState>(loadSetup);

  useEffect(() => {
    window.localStorage.setItem(setupStorageKey, JSON.stringify(setup));
  }, [setup]);

  function updateSetup(patch: Partial<SetupState>) {
    setSetup((currentSetup) => normalizeSetup({ ...currentSetup, ...patch }));
  }

  return [setup, updateSetup] as const;
}

function getSquad(club: Club): Player[] {
  const surnames = [
    'Silva',
    'Costa',
    'Pereira',
    'Santos',
    'Ferreira',
    'Oliveira',
    'Rossi',
    'Martins',
    'Almeida',
    'Gomes',
    'Lima',
    'Moreira',
    'Fontana',
    'Marino',
    'Correia',
    'Nunes',
    'Teixeira',
    'Barbosa',
    'Cardoso',
    'Mancini',
    'Vieira',
    'Ricci',
    'Azevedo',
    'Bianchi',
  ];
  const positions = [
    'GR',
    'GR',
    'D DC',
    'D D',
    'D E',
    'L/D C',
    'MD C',
    'MD DC',
    'MD D',
    'MD E',
    'M C',
    'M D',
    'M E',
    'MO C',
    'A C',
    'A D',
    'A E',
    'D/MD E',
    'D/MD D',
    'M/AC',
    'PL',
    'D C',
    'MD EC',
    'A C',
  ];
  const clubToken = club.name.split(' ')[0].replace(/[^A-Za-zÀ-ÿ]/g, '');

  return positions.map((position, index) => ({
    name: `${surnames[(index + club.name.length) % surnames.length]}, ${clubToken.slice(0, 1)}${
      index + 1
    }`,
    position,
    flag: index % 7 === 0 ? 'Int' : '',
  }));
}

function getNewsItems(setup: SetupState, club: Club) {
  const managerName = getManagerName(setup);
  return [
    ['Dom 29 Jul MNH', `2001/02: ${club.division}: calendarização definida`],
    ['Dom 29 Jul MNH', `Direção do ${club.name} quer uma época forte`],
    ['Dom 29 Jul MNH', `${club.name} escolhe ${managerName} para treinador`],
  ];
}

type GameFrameProps = {
  title: string;
  children: ReactNode;
  previousTo?: string;
  nextTo?: string;
  bottomBackTo?: string;
  bottomNextTo?: string;
  bottomBackLabel?: string;
  bottomNextLabel?: string;
  backgroundUrl?: string;
  frameText?: FrameText;
  sidebarMode?: 'setup' | 'game';
  managerName?: string;
  headlineTitle?: boolean;
};

function GameFrame({
  title,
  children,
  previousTo,
  nextTo,
  bottomBackTo,
  bottomNextTo,
  bottomBackLabel,
  bottomNextLabel,
  backgroundUrl,
  frameText = defaultFrameText,
  sidebarMode = 'setup',
  managerName = 'Treinador',
  headlineTitle = false,
}: GameFrameProps) {
  const gamePanelStyle = backgroundUrl
    ? ({ '--screen-background': `url("${backgroundUrl}")` } as CSSProperties)
    : undefined;
  const isGameMode = sidebarMode === 'game';

  return (
    <main className="page-shell">
      <section className="cm-screen" aria-label={frameText.ariaLabel}>
        <aside className="cm-sidebar">
          <div className="version-box">
            <span>{isGameMode ? 'Domingo' : frameText.versionLabel}</span>
            <strong>{isGameMode ? '29.7.01 MNH' : '3.9.60'}</strong>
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

          {isGameMode ? (
            <>
              <button className="side-button active" type="button">
                Continuar Jogo
              </button>
              <button className="side-button active" type="button">
                {managerName}
              </button>
              <button className="side-button active" type="button">
                Competições
              </button>
              <button className="side-button active" type="button">
                Nações & Clubes
              </button>
              <button className="side-button active" type="button">
                Procurar
              </button>
              <button className="side-button active" type="button">
                Opções Jogo
              </button>
              <span className="news-alert">Tem Notícias</span>
            </>
          ) : (
            <>
              <button className="side-button disabled" type="button" disabled>
                {frameText.addManager}
              </button>
              <Link className="side-button active" to="/menu">
                {frameText.restartGame}
              </Link>
              <button className="side-button active" type="button">
                {frameText.exitGame}
              </button>
            </>
          )}
        </aside>

        <section
          className={backgroundUrl ? 'game-panel has-photo-background' : 'game-panel'}
          style={gamePanelStyle}
        >
          <header className="game-title">{headlineTitle ? title : productName}</header>
          {!headlineTitle ? <div className="section-title">{title}</div> : null}

          {children}

          <footer className="bottom-actions">
            {bottomBackTo ? (
              <Link className="bottom-button" to={bottomBackTo}>
                {bottomBackLabel ?? frameText.back}
              </Link>
            ) : (
              <button type="button" disabled>
                {bottomBackLabel ?? frameText.back}
              </button>
            )}
            {bottomNextTo ? (
              <Link className="bottom-button" to={bottomNextTo}>
                {bottomNextLabel ?? frameText.next}
              </Link>
            ) : (
              <button type="button" disabled>
                {bottomNextLabel ?? frameText.next}
              </button>
            )}
          </footer>
        </section>
      </section>
    </main>
  );
}

type IntroArtworkProps = {
  assetUrl: string;
  kicker: string;
  title: string;
};

function IntroArtwork({ assetUrl, kicker, title }: IntroArtworkProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <>
      {!imageFailed ? (
        <img className="intro-image" src={assetUrl} alt="" onError={() => setImageFailed(true)} />
      ) : (
        <div className="intro-fallback" aria-hidden="true">
          <span>{kicker}</span>
          <strong>{title}</strong>
        </div>
      )}
    </>
  );
}

export function IntroPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      navigate('/menu', { replace: true });
    }, 8400);

    return () => window.clearTimeout(timer);
  }, [navigate]);

  return (
    <main className="intro-shell" aria-label="Abertura do jogo">
      <section className="intro-screen">
        {introSplashes.map((splash, index) => (
          <div
            className="intro-splash"
            key={splash.id}
            style={{ '--intro-index': index } as CSSProperties}
          >
            <IntroArtwork assetUrl={splash.assetUrl} kicker={splash.kicker} title={splash.title} />
          </div>
        ))}

        <div className="intro-final">
          <div className="intro-title-mark">
            <span>Open Manager</span>
            <strong>∞</strong>
          </div>
        </div>

        <Link className="intro-skip" to="/menu" replace>
          Saltar
        </Link>
      </section>
    </main>
  );
}

function App() {
  const [searchParams] = useSearchParams();
  const locale = getHomeLocale(searchParams.get('lang'));
  const text = homeLocales[locale];
  const backgroundUrl = useMemo(
    () => startBackgrounds[Math.floor(Math.random() * startBackgrounds.length)],
    [],
  );

  return (
    <GameFrame
      title={text.screenTitle}
      nextTo="/new-game"
      bottomNextTo="/new-game"
      backgroundUrl={backgroundUrl}
      frameText={text}
    >
      <div className="menu-grid home-menu-grid">
        <Link className="menu-button" to="/new-game">
          {text.startNewGame}
        </Link>
        <button type="button">{text.quickStart}</button>
        <button type="button">{text.loadGame}</button>
        <button type="button">{text.deleteGame}</button>
        <button type="button">{text.networkGame}</button>
        <Link className="menu-button" to={getLocalizedPath('/settings', locale)}>
          {text.settings}
        </Link>
        <button type="button">{text.hallOfFame}</button>
        <button type="button">{text.credits}</button>
        <button className="menu-button menu-button-centered" type="button">
          {text.internet}
        </button>
      </div>
    </GameFrame>
  );
}

export function NewGamePage() {
  const [setup, updateSetup] = useSetupState();
  const activeCountries = getActiveCountries(setup);

  function updateLeagueMode(countryId: string, mode: LeagueMode) {
    const leagueModes = {
      ...setup.leagueModes,
      [countryId]: mode,
    };
    const nextSetup = normalizeSetup({
      ...setup,
      leagueModes,
    });
    updateSetup(nextSetup);
  }

  return (
    <GameFrame
      title="Escolher Campeonato(s)"
      previousTo="/menu"
      nextTo={activeCountries.length > 0 ? '/start-season' : undefined}
      bottomBackTo="/menu"
      bottomNextTo={activeCountries.length > 0 ? '/start-season' : undefined}
      backgroundUrl="/assets/backgrounds/realmadrid1.png"
    >
      <div className="mock-league-screen">
        <div className="league-toolbar">
          <span>Jogadores Reais:</span>
          <button type="button" className="toggle-on">
            Sim
          </button>
          <button type="button">Não</button>
          <span>Definição Atributos</span>
          <button type="button" className="toggle-on">
            Sim
          </button>
          <button type="button">Não</button>
          <button
            type="button"
            onClick={() =>
              updateSetup({
                leagueModes: countries.reduce<Record<string, LeagueMode>>((modes, country) => {
                  modes[country.id] = 'chosen';
                  return modes;
                }, {}),
              })
            }
          >
            Escolher Todos
          </button>
          <button
            type="button"
            onClick={() =>
              updateSetup({
                leagueModes: countries.reduce<Record<string, LeagueMode>>((modes, country) => {
                  modes[country.id] = country.id === 'italy' ? 'chosen' : 'none';
                  return modes;
                }, {}),
              })
            }
          >
            Não Escolher Todos
          </button>
        </div>
        <div className="mock-scroll-list league-choice-list">
          {countries.map((country) => {
            const mode = setup.leagueModes[country.id] ?? 'none';

            return (
              <div className="league-choice-row interactive-row" key={country.id}>
                <strong className={mode !== 'none' ? 'selected-text' : ''}>{country.name}</strong>
                <button
                  className={mode === 'chosen' ? 'selected-box mode-button' : 'mode-button'}
                  type="button"
                  onClick={() =>
                    updateLeagueMode(country.id, mode === 'chosen' ? 'none' : 'chosen')
                  }
                >
                  {mode === 'chosen' ? 'ESCOLHIDO' : '-'}
                </button>
                <button
                  className={mode === 'background' ? 'selected-box mode-button' : 'mode-button'}
                  type="button"
                  onClick={() =>
                    updateLeagueMode(country.id, mode === 'background' ? 'none' : 'background')
                  }
                >
                  {mode === 'background' ? 'FUNDO' : '-'}
                </button>
                <span>{country.league}</span>
              </div>
            );
          })}
        </div>
      </div>
    </GameFrame>
  );
}

export function SettingsPage() {
  const [searchParams] = useSearchParams();
  const currentLocale = getHomeLocale(searchParams.get('lang'));
  const [draftLocale, setDraftLocale] = useState<HomeLocale>(currentLocale);

  return (
    <GameFrame
      title="Definições do Jogo"
      previousTo={getLocalizedPath('/menu', currentLocale)}
      bottomBackTo={getLocalizedPath('/menu', currentLocale)}
    >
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
              <select
                id="language"
                value={draftLocale}
                onChange={(event) => setDraftLocale(getHomeLocale(event.target.value))}
              >
                <option value="pt-BR">Português (BR)</option>
                <option value="en-US">English (US)</option>
                <option value="es">Español</option>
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
          <Link className="modal-button" to={getLocalizedPath('/menu', draftLocale)}>
            OK
          </Link>
          <Link className="modal-button" to={getLocalizedPath('/menu', currentLocale)}>
            Cancelar
          </Link>
        </div>
      </div>
    </GameFrame>
  );
}

export function StartSeasonPage() {
  const [setup, updateSetup] = useSetupState();
  const [isLoading, setIsLoading] = useState(false);
  const startDates = Array.from(
    new Set(getActiveCountries(setup).flatMap((country) => country.startDates)),
  );

  useEffect(() => {
    if (!isLoading) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 900);

    return () => window.clearTimeout(timer);
  }, [isLoading]);

  return (
    <GameFrame
      title="Escolher Iniciar Época"
      previousTo="/new-game"
      nextTo="/manager-setup"
      bottomBackTo="/new-game"
      bottomNextTo={isLoading ? undefined : '/manager-setup'}
      backgroundUrl="/assets/backgrounds/psg1.png"
    >
      <div className={isLoading ? 'season-options is-loading' : 'season-options'}>
        {startDates.map((startDate) => (
          <button
            className={setup.startDate === startDate ? 'selected-season' : ''}
            key={startDate}
            type="button"
            onClick={() => {
              updateSetup({ startDate });
              setIsLoading(true);
            }}
          >
            {startDate}
          </button>
        ))}
      </div>
      {isLoading ? (
        <div className="loading-strip" role="status">
          <span>Iniciando Ligas</span>
          <div>
            <i />
          </div>
        </div>
      ) : null}
    </GameFrame>
  );
}

export function ManagerSetupPage() {
  const [setup, updateSetup] = useSetupState();
  const canContinue =
    setup.managerFirstName.trim().length > 0 && setup.managerLastName.trim().length > 0;

  return (
    <GameFrame
      title="Escolha Nome"
      previousTo="/start-season"
      nextTo={canContinue ? '/manager-nationality' : undefined}
      bottomBackTo="/start-season"
      bottomNextTo={canContinue ? '/manager-nationality' : undefined}
      bottomBackLabel="Cancelar"
      backgroundUrl="/assets/backgrounds/realmadrid1.png"
    >
      <div className="manager-name-form">
        <label>
          <span>Primeiro Nome</span>
          <input
            required
            value={setup.managerFirstName}
            onChange={(event) => updateSetup({ managerFirstName: event.target.value })}
          />
        </label>
        <label>
          <span>Último Nome</span>
          <input
            required
            value={setup.managerLastName}
            onChange={(event) => updateSetup({ managerLastName: event.target.value })}
          />
        </label>
        <label>
          <span>Password (Opcional)</span>
          <input type="password" />
        </label>
        <label>
          <span>Rescreva</span>
          <input type="password" />
        </label>
      </div>
    </GameFrame>
  );
}

export function ManagerNationalityPage() {
  const [setup, updateSetup] = useSetupState();

  return (
    <GameFrame
      title="Escolha Nacionalidade"
      previousTo="/manager-setup"
      nextTo="/select-clubs"
      bottomBackTo="/manager-setup"
      bottomNextTo="/select-clubs"
      backgroundUrl="/assets/backgrounds/sportinglisbon1.png"
    >
      <div className="nationality-tools">
        <select
          aria-label="Filtrar nacionalidade"
          value={setup.nationality}
          onChange={(event) => updateSetup({ nationality: event.target.value })}
        >
          {nationalities.map(([name]) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>
      <div className="nationality-grid compact-nationality-grid">
        {nationalities.map(([name, zone]) => (
          <button
            className={
              setup.nationality === name ? 'nationality-row selected-row' : 'nationality-row'
            }
            key={name}
            type="button"
            onClick={() => updateSetup({ nationality: name })}
          >
            <span>{name}</span>
            <strong>{zone}</strong>
          </button>
        ))}
      </div>
    </GameFrame>
  );
}

export function SelectClubsPage() {
  const [setup, updateSetup] = useSetupState();
  const activeCountries = getActiveCountries(setup);
  const selectedCountry = getCountry(setup.selectedCountryId);
  const selectedClub = getClub(setup.selectedClubId);

  return (
    <GameFrame
      title="Escolha Equipa"
      previousTo="/manager-nationality"
      nextTo={`/clubs/${selectedClub.id}`}
      bottomBackTo="/manager-nationality"
      bottomNextTo={`/clubs/${selectedClub.id}`}
      backgroundUrl="/assets/backgrounds/santos1.png"
    >
      <div className="club-tools">
        <select
          aria-label="País"
          value={selectedCountry.id}
          onChange={(event) => {
            const country = getCountry(event.target.value);
            updateSetup({
              selectedCountryId: country.id,
              selectedClubId: country.clubs[0].id,
            });
          }}
        >
          {activeCountries.map((country) => (
            <option key={country.id} value={country.id}>
              {country.name}
            </option>
          ))}
        </select>
      </div>
      <div className="mock-scroll-list club-choice-list">
        {selectedCountry.clubs.map((club) => (
          <Link
            className={
              setup.selectedClubId === club.id ? 'club-choice-row selected-row' : 'club-choice-row'
            }
            key={club.id}
            to={`/clubs/${club.id}`}
            onClick={() => updateSetup({ selectedClubId: club.id })}
          >
            <span>{club.name}</span>
            <strong>{club.countryCode}</strong>
            <em>{club.division}</em>
          </Link>
        ))}
      </div>
    </GameFrame>
  );
}

export function ClubPage() {
  const { clubId } = useParams();
  const [setup, updateSetup] = useSetupState();
  const club = getClub(clubId ?? setup.selectedClubId);
  const squad = getSquad(club);

  useEffect(() => {
    if (club.id !== setup.selectedClubId) {
      updateSetup({
        selectedCountryId: club.countryId,
        selectedClubId: club.id,
      });
    }
  }, [club.id, club.countryId, setup.selectedClubId, updateSetup]);

  return (
    <GameFrame
      title={club.name}
      previousTo="/select-clubs"
      nextTo="/confirm"
      bottomBackTo="/select-clubs"
      bottomNextTo="/confirm"
      backgroundUrl="/assets/backgrounds/sportinglisbon1.png"
    >
      <Link className="assume-button" to="/confirm">
        Assumir Controlo
      </Link>
      <nav className="club-tabs" aria-label="Secções do clube">
        <button className="active" type="button">
          Plantel
        </button>
        <button type="button">Transferências</button>
        <button type="button">Próximo Jogo</button>
        <button type="button">Calendário</button>
        <button type="button">Informação Geral</button>
      </nav>
      <div className="club-data-strip">
        <span>{club.stadium}</span>
        <span>{club.colors}</span>
        <strong>Rep {club.reputation}</strong>
      </div>
      <div className="squad-tools">
        <select aria-label="Ver" defaultValue="Ver">
          <option>Ver</option>
        </select>
        <select aria-label="Critério" defaultValue="Critério">
          <option>Critério</option>
        </select>
        <select aria-label="Filtrar" defaultValue="Filtrar">
          <option>Filtrar</option>
        </select>
      </div>
      <div className="squad-title">Posição</div>
      <div className="squad-list">
        {squad.map((player) => (
          <div className="squad-row" key={`${player.name}-${player.position}`}>
            <i />
            <span>{player.flag}</span>
            <strong>{player.name}</strong>
            <em>{player.position}</em>
          </div>
        ))}
      </div>
      <nav className="club-bottom-tabs" aria-label="Ações do clube">
        <button type="button">Tácticas</button>
        <button type="button">Treino</button>
        <button type="button">Último Jogo</button>
        <button type="button">{club.division}</button>
        <button type="button">Historial</button>
      </nav>
    </GameFrame>
  );
}

export function ConfirmManagerPage() {
  const [setup] = useSetupState();
  const club = getClub(setup.selectedClubId);
  const managerName = getManagerName(setup);

  return (
    <GameFrame
      title={managerName}
      previousTo={`/clubs/${club.id}`}
      nextTo="/manager-status"
      bottomBackTo={`/clubs/${club.id}`}
      bottomNextTo="/manager-status"
      bottomBackLabel="Não"
      bottomNextLabel="Sim"
      backgroundUrl="/assets/backgrounds/psg1.png"
    >
      <div className="confirm-panel">
        <h2>Confirmar Por Favor</h2>
        <p>Assumir controlo da {club.name} ?</p>
      </div>
    </GameFrame>
  );
}

export function ManagerStatusPage() {
  const [setup] = useSetupState();
  const club = getClub(setup.selectedClubId);

  return (
    <GameFrame
      title="Estatuto Treinador"
      previousTo="/confirm"
      nextTo="/game"
      bottomBackTo="/confirm"
      bottomNextTo="/game"
      bottomNextLabel="Terminar"
      backgroundUrl="/assets/backgrounds/realmadrid1.png"
    >
      <div className="manager-status-table">
        <strong>{getManagerName(setup)}</strong>
        <span>{club.name}</span>
        <em>Activo</em>
      </div>
    </GameFrame>
  );
}

export function GameCreatedPage() {
  const [setup] = useSetupState();
  const club = getClub(setup.selectedClubId);
  const managerName = getManagerName(setup);
  const newsItems = getNewsItems(setup, club);

  return (
    <GameFrame
      title={`Notícias para ${managerName}`}
      previousTo="/manager-status"
      bottomBackTo="/manager-status"
      sidebarMode="game"
      managerName={managerName}
      headlineTitle
      backgroundUrl="/assets/backgrounds/saopaulo1.png"
    >
      <nav className="news-tabs" aria-label="Tipos de notícia">
        <button className="active" type="button">
          Todas
        </button>
        <button type="button">Mensagens</button>
        <button type="button">Competições</button>
        <button type="button">Lesões e Suspensões</button>
      </nav>
      <div className="news-list">
        {newsItems.map(([date, headline], index) => (
          <div className={index === 2 ? 'news-row active' : 'news-row'} key={headline}>
            <span>{date}</span>
            <strong>{headline}</strong>
          </div>
        ))}
      </div>
      <div className="news-filter">
        <span>Filtro:</span>
        <button type="button">Ler Próxima</button>
      </div>
      <article className="news-story">
        <h2>
          {club.name} escolhe {managerName} para treinador
        </h2>
        <p>
          A direção do {club.name} indicou {managerName} para o cargo de treinador principal do
          clube.
        </p>
      </article>
      <nav className="club-bottom-tabs news-bottom-tabs" aria-label="Categorias de notícias">
        <button type="button">Contratos e Imprensa</button>
        <button type="button">Transferências</button>
        <button type="button">Empregos</button>
        <button type="button">Registos</button>
      </nav>
    </GameFrame>
  );
}

export default App;
