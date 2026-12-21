# XII Energy design system

The homepage is the visual source of truth. These primitives are opt-in so existing homepage sections retain their present appearance while subpages migrate.

## Composition

- Use `Surface` for light ambient, technical precision, and dark authority bands. Add grid, vignette, and hairline layers through its props rather than competing background utilities.
- Use `--space-section` / `--space-section-desktop` for vertical rhythm; mobile preserves 16px gutters, 72px section spacing, 30px cards, and 32px card padding.
- Use `MediaPanel` for image or visual containers. It preserves the homepage radius, overflow, border, and shadow treatments.

## Type and accent

- `type-hero`, `type-h2`, `type-lead`, `type-eyebrow`, `type-card-title`, and `type-card-body` encode the homepage's Manrope/Inter/IBM Plex hierarchy.
- `SectionHeader` accepts an optional `accent` substring. It uses XII Green on light surfaces and Growth Lime on dark surfaces.

## Cards and controls

- `ui-card-light`, `ui-card-dark`, and `ui-card-glass` share the homepage radius and surface treatments.
- `Chip` provides the mono, 44px-minimum pill treatment for compact labels and filters.
- `ui-pill` is the base for pill links/buttons; pair it with the existing `m-press-pill` interaction class when interactive.

## Motion and accessibility

- Keep existing `Reveal` and `m-press-*` utilities. They use the established hydraulic easing and respect reduced motion.
- Preserve visible focus, 44px targets, semantic headings, and image alt text. Never use contrast-reducing text directly over photography without a scrim.
