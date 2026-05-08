# Initial Setup PRD

## Summary

The first playable slice of Open Manager ∞ reproduces the early setup rhythm of a classic football manager: start a game, choose championships, choose a season start, create a manager, select nationality, select a club, confirm the appointment and land in the first news inbox.

This milestone is UI-first and mock-data driven. It proves flow, layout density and visual language before the project commits to a full simulation model.

## Goals

- Provide a complete click-through path from the initial menu to the first in-game news screen.
- Use dynamic mock data for leagues, nationalities, clubs, squad and news.
- Keep the retro 800x600 frame, left command rail, red title bar, yellow headings, blue outlines and grey bottom navigation.
- Avoid redistributing proprietary assets or copied data files.
- Document the product behavior for the initial setup flow.

## Non-Goals

- Real database import.
- Save-game compatibility.
- Match engine behavior.
- Transfer market simulation.
- Binary parsing in browser code.
- Persisted save-game state beyond the setup prototype.

## User Journey

1. Enter the initial menu.
2. Start a new game.
3. Review championship selections.
4. Choose the season start.
5. Enter manager name details.
6. Choose manager nationality.
7. Choose a club.
8. Review the selected club squad.
9. Confirm taking control.
10. Review manager status.
11. Land on the first news inbox.

## Screen Requirements

### Initial Menu

- Show Open Manager ∞ branding.
- Show a 3.9.60-style version box in the left rail.
- Show Start New Game, Settings and Internet Pages among the menu actions.
- Keep language selection in settings, not on the menu.

### Championship Selection

- Show a country matrix with selected/background status.
- Include visual controls for real players, attribute definition, choose all and choose none.
- Limit the list to 10 high-profile football countries.
- Allow each country to be unselected, chosen or background.

### Season Start

- Show season starts derived from the currently selected countries.
- Show a short mock loading bar when selecting a season.

### Manager Name

- Collect required first name and last name, plus optional password and password rewrite.
- Start with empty name fields by default.
- Disable next navigation until first name and last name are filled.

### Nationality

- Show a two-column nationality list with region codes.
- Limit the list to 10 common football nationalities.
- Allow interactive nationality selection.

### Club Selection

- Show 20 first-division mock clubs per active selected country.
- Include a country dropdown populated from countries selected in the championship screen.
- Re-render the club list when the country changes.
- Make every club clickable.

### Club Squad

- Show the selected club title and an Assumir Controlo action.
- Show tab row, squad table and lower contextual action tabs.
- Show mock club data: stadium, colors, reputation and generated squad.

### Confirmation

- Ask whether the entered manager should assume control of the selected club.
- Use bottom buttons Não and Sim.

### Manager Status

- Show manager name, club and active status.
- Terminar advances to the first news screen.

### News Inbox

- Switch the left rail into in-game mode.
- Show current mock date.
- Show news tabs, mock news rows and a selected article.
- Highlight the appointment story using the selected manager and selected club names.

## Acceptance Criteria

- `npm run validate` passes.
- The route path works from `/menu` through `/game`.
- No screen requires original game assets.
- The Wine installation and extracted ISO remain under ignored local paths.
- The UI is close enough to guide future component extraction without blocking on exact pixel matching.
