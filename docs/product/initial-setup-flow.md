# Initial Setup Flow

This document describes the first playable setup flow implemented with mock data.

## Route Map

```text
/menu
  -> /new-game
  -> /start-season
  -> /manager-setup
  -> /manager-nationality
  -> /select-clubs
  -> /clubs/:clubId
  -> /confirm
  -> /manager-status
  -> /game
```

## Flow Detail

### 1. Menu

The menu is the primary entry point after the intro. It presents major commands in a two-column grid and sends the user into `/new-game`.

Settings remains a separate modal-style screen. The language selector belongs there and returns to `/menu` with a locale query string.

### 2. Choose Championships

`/new-game` shows a 10-country championship matrix. Each country can be toggled between unselected, chosen and background.

### 3. Choose Season Start

`/start-season` presents start-date choices derived from the selected countries.

### 4. Manager Name

`/manager-setup` collects manager identity:

- first name, required;
- last name, required;
- optional password;
- password rewrite.

Next is disabled until first name and last name are filled.

### 5. Nationality

`/manager-nationality` shows a 10-option nationality list with region codes. The selected value updates setup state.

### 6. Choose Team

`/select-clubs` shows 20 mock first-division clubs for the selected country. The country dropdown is populated from active championship selections and re-renders the club list when changed.

### 7. Club Squad

`/clubs/:clubId` shows a selected-club squad overview:

- top club title;
- Assumir Controlo action;
- tab row;
- squad table;
- lower contextual actions.

### 8. Confirm Appointment

`/confirm` asks:

```text
Assumir controlo da AS Roma ?
```

The bottom actions become Não and Sim.

### 9. Manager Status

`/manager-status` shows selected manager name, selected club and Activo. Terminar advances to `/game`.

### 10. News Inbox

`/game` is the first in-game shell. The side rail changes from setup commands to in-game commands, the date box changes to a mock Sunday date and the main panel shows news for the selected manager and club.

## Mock State

The current flow stores setup state locally in the browser while keeping the app route-driven. The next milestone should move this into a typed game module:

```text
GameSetup {
  locale
  leagues
  startDate
  manager
  nationality
  club
}
```

Then:

```text
createInitialGameState(setup) -> GameState
```
