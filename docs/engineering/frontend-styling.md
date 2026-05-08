# Frontend Styling Direction

The current global stylesheet is acceptable for the first mock flow, but it should not be the long-term UI architecture.

## Recommendation

Use CSS Modules as the next step.

Reasons:

- works with Vite without adding runtime styling dependencies;
- keeps styles close to components without putting CSS in TypeScript;
- makes class ownership explicit;
- allows gradual migration from the current global stylesheet;
- fits the retro UI, which is mostly static layout and reusable primitives.

## Alternative

Styled-components is viable if the app later needs runtime theme switching or style variants derived heavily from component props. For the current project, it adds a runtime dependency before the design primitives are stable.

## Suggested Primitives

Extract these before adding more screens:

- app frame;
- side rail;
- title bar;
- section heading;
- bottom navigation;
- retro button;
- tab strip;
- dense list;
- modal panel;
- mock scrollbar.
