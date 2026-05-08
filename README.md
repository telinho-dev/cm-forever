# Open Manager ∞

Web MVP inspired by classic football management flows.

## Local Setup

```bash
npm install
npm run dev
```

Useful commands:

```bash
npm run tsc
npm run lint
npm run format:check
npm run build
npm run validate
```

## Current Mock Flow

```text
/menu -> /new-game -> /start-season -> /manager-setup
  -> /manager-nationality -> /select-clubs -> /clubs/roma
  -> /confirm -> /manager-status -> /game
```

## Project Docs

- [Initial setup PRD](docs/product/initial-setup-prd.md)
- [Initial setup flow](docs/product/initial-setup-flow.md)
- [Frontend styling direction](docs/engineering/frontend-styling.md)

## Repository Rules

- Do not commit ISO files, extracted game files, proprietary databases, manuals, executables or raw assets from the original game.
- Local reference material belongs under `reference/local/`, which is ignored by Git.
- UI assets committed to `public/` must either be original, generated for this project, permissively licensed, or otherwise safe to redistribute.
