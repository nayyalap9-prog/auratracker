# Design Brief

## Direction

**AuraTracker** — A premium personal finance dashboard combining expense logging, analytics, and budget management with a polished, trustworthy interface.

## Tone

Dark editorial SaaS aesthetic inspired by Linear and Stripe — refined typography, high contrast, spacious density, and minimal decoration to focus user attention on financial insights and decision-making.

## Differentiation

Animated chart transitions with cohesive categorical color palette; sidebar active state features teal underline and smooth transition choreography; golden accent for budget alerts and actionable highlights.

## Color Palette

| Token      | Light OKLCH       | Dark OKLCH        | Role                              |
|------------|-------------------|-------------------|-----------------------------------|
| background | 0.99 0.005 260    | 0.145 0.014 260   | Page background, editorial feel   |
| foreground | 0.15 0.01 260     | 0.95 0.01 260     | Primary text, high contrast       |
| card       | 1.0 0.0 0         | 0.18 0.014 260    | Card surfaces, content zones      |
| primary    | 0.45 0.2 265      | 0.75 0.15 190     | Teal — actionable UI, links       |
| secondary  | 0.95 0.01 260     | 0.22 0.02 260     | Subtle backgrounds, dividers      |
| accent     | 0.65 0.18 55      | 0.72 0.17 70      | Golden — alerts, highlights       |
| muted      | 0.95 0.01 260     | 0.22 0.02 260     | Disabled, low-emphasis states     |
| destructive| 0.55 0.22 25      | 0.55 0.2 25       | Danger, deletion actions          |

## Typography

- **Display**: Space Grotesk — Bold, geometric, tech-forward headings and feature text
- **Body**: DM Sans — Clean, neutral, optimized for dashboard labels and transaction lists
- **Mono**: Geist Mono — Code-like precision for numerical displays and timestamps
- **Scale**: Hero `text-4xl font-bold tracking-tight`, h2 `text-2xl font-bold`, label `text-xs font-semibold uppercase tracking-widest`, body `text-sm md:text-base`

## Elevation & Depth

Cards and sections use subtle shadows (`shadow-subtle`) for light layering; elevated surfaces (`shadow-elevated`) for modals and popovers. Light mode uses faint card borders; dark mode relies on background differentiation and shadows for hierarchy.

## Structural Zones

| Zone    | Light Treatment              | Dark Treatment                | Notes                                     |
|---------|------------------------------|-------------------------------|-------------------------------------------|
| Header  | `bg-card border-b border-border` | `bg-card border-b border-sidebar-border` | Branded navigation with subtle separation |
| Sidebar | `bg-sidebar border-r border-sidebar-border` | `bg-sidebar border-r border-sidebar-border` | Active nav item: `bg-muted text-primary underline` + smooth transition |
| Content | `bg-background` → `bg-muted/30` | `bg-background` → `bg-muted/20` | Alternating sections for visual rhythm    |
| Footer  | `bg-secondary border-t border-border` | `bg-muted border-t border-sidebar-border` | Minimal; hidden on most pages             |

## Spacing & Rhythm

16px base unit (`p-4`) with 8px micro-intervals (`gap-2`, `mb-1`). Dashboard grid uses 24px (`gap-6`) between cards for spacious composition. Sidebar items: 12px vertical padding, 16px horizontal. Section headings have 32px top margin, content below has 24px gap.

## Component Patterns

- **Buttons**: Primary (teal bg, white text), secondary (border only), destructive (red). 8px radius, smooth hover scale transform.
- **Cards**: `bg-card rounded-lg shadow-subtle p-6`, no visible border in dark mode; light 1px border in light mode. Chart cards include responsive container queries.
- **Input Fields**: `bg-input border border-border rounded-md focus:ring-2 focus:ring-primary`. Mono font for number inputs.
- **Badges**: Categorical colors (chart-1 through chart-5) for expense tags; compact 4px radius.

## Motion

- **Entrance**: `animate-fade-in` (0.4s ease-in-out) on page load and modal opens; `animate-slide-up` (0.5s cubic) for card elements from bottom.
- **Hover**: `.transition-smooth` on all interactive elements; scale buttons (1.02), shift shadow on cards.
- **Decorative**: Chart bars animate on load; sidebar active state underline expands smoothly; budget alert pulses on overage.

## Constraints

- No gradients or blur effects — solid colors and shadows only for premium restraint
- Chart palette (chart-1 through chart-5) reserved exclusively for expense categories; reuse consistently across all visualizations
- Active sidebar state requires visual hierarchy: background color + underline; no icon-only signaling
- Text must maintain 4.5:1 contrast minimum in both light and dark modes

## Signature Detail

**Smooth animated sidebar navigation** with teal underline that expands/contracts on active state transition. Combined with cohesive categorical chart colors and golden accents for budget alerts, creates a distinctive and memorable dashboard experience that feels premium yet accessible.
