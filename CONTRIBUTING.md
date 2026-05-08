# Contributing

Open Manager ∞ is early-stage. The best contributions are small, focused and easy to review.

## Ground Rules

- Do not commit ISO files, extracted game files, manuals, executables, proprietary databases or copied original assets.
- Do not add real-world data unless its license is clear and compatible with the project.
- Keep pull requests focused on one behavior or one documentation improvement.
- Run `npm run validate` before opening a pull request.
- Prefer issues or short design notes before large features.

## Local Development

```bash
npm install
npm run dev
```

Validation:

```bash
npm run validate
```

This runs TypeScript, linting, Prettier checks and the production build.

## Pull Request Checklist

- The PR has a clear scope.
- UI changes describe the before/after behavior.
- Domain logic changes include tests when a test harness exists.
- New data or assets include source and license notes.
- `npm run validate` passes locally.

## Architecture Expectations

- Keep React screens focused on rendering and routing.
- Put game rules, reducers and deterministic simulation logic in pure TypeScript modules.
- Keep generated game state serializable.
- Do not introduce backend, storage or network assumptions without an issue first.
- Prefer boring dependencies with active maintenance and clear licenses.

## Working With Original-Game References

Reference material can help us understand flows, terminology and UX. It must not become redistributed project content.

Allowed:

- Behavioral notes.
- Clean-room schemas.
- Original implementation plans.
- Manually created test fixtures with safe data.

Not allowed:

- Original ISO files.
- Extracted original files.
- Original databases.
- Original executables.
- Copied manuals or long text excerpts.
- Copied images, backgrounds, logos or icons.
