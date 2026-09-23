# ADR 0002: Styling Approach

## Problem
Need a design-system-driven styling approach that stays performant and consistent as the
site grows.

## Options Considered
1. Tailwind CSS v4 + CSS custom properties for tokens
2. CSS-in-JS (styled-components / Emotion)
3. Vanilla CSS Modules

## Decision
Tailwind CSS v4, with all design tokens defined as CSS custom properties (`tokens.css`)
and consumed by both Tailwind's `@theme` and directly in component styles.

## Why
- Zero runtime cost — CSS-in-JS injects styles at runtime, adding JS execution cost on
  every render, directly working against the 60fps goal.
- Tokens-as-CSS-variables means one source of truth that's also directly usable outside
  Tailwind (inline styles, animation code).
- Tailwind v4's CSS-first config reduces build tooling complexity versus v3.

## Trade-offs
Utility-class verbosity in JSX — mitigated by extracting repeated patterns into components.

## Future Implications
Any future admin dashboard or account UI reuses the exact same token set.
