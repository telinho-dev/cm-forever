import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import App, {
  ClubPage,
  ConfirmManagerPage,
  GameCreatedPage,
  IntroPage,
  ManagerNationalityPage,
  ManagerSetupPage,
  ManagerStatusPage,
  NewGamePage,
  SelectClubsPage,
  SettingsPage,
  StartSeasonPage,
} from './App';
import './styles.css';

const router = createBrowserRouter([
  {
    path: '/',
    element: <IntroPage />,
  },
  {
    path: '/menu',
    element: <App />,
  },
  {
    path: '/new-game',
    element: <NewGamePage />,
  },
  {
    path: '/select-clubs',
    element: <SelectClubsPage />,
  },
  {
    path: '/clubs/:clubId',
    element: <ClubPage />,
  },
  {
    path: '/start-season',
    element: <StartSeasonPage />,
  },
  {
    path: '/manager-setup',
    element: <ManagerSetupPage />,
  },
  {
    path: '/manager-nationality',
    element: <ManagerNationalityPage />,
  },
  {
    path: '/confirm',
    element: <ConfirmManagerPage />,
  },
  {
    path: '/manager-status',
    element: <ManagerStatusPage />,
  },
  {
    path: '/game',
    element: <GameCreatedPage />,
  },
  {
    path: '/settings',
    element: <SettingsPage />,
  },
]);

const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>,
  );
}
