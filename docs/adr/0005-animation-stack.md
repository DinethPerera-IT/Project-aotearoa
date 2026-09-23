# ADR 0005: Animation Stack

## Problem
Need premium, cinematic interactions (smooth scroll, reveals, parallax, hover effects) at
a consistent 60fps, with minimal JavaScript weight.

## Decision
Split responsibility: **Lenis** owns the physical feel of scrolling, **Framer Motion**
owns element-level reveal/transition animation, and plain **CSS transitions** are used
wherever a single property animates on hover.

## Why
Native CSS scroll-driven animations and View Transitions are not yet reliably supported
across all target browsers (notably Safari), so using them as the *only* mechanism would
leave a visibly degraded experience on a portfolio site where visual polish is the point.
One library per concern is easier to reason about and swap than a single all-purpose
library. GSAP rejected as more powerful than needed here, larger bundle.

## Trade-offs
Two animation-related dependencies instead of one.

## Future Implications
Re-evaluate native CSS scroll-driven animations once browser support is universal.
