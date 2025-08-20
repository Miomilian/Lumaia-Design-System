# Development Contract: Lumaia Design System

This document describes the standards, deliverables and quality gates the team will follow while building the Lumaia design system and its associated documentation site.  
The contract sets expectations between designers, developers and stakeholders. It is designed to be realistic – the scope outlined below reflects what can be delivered given current resources and timelines.

## Scope

* **Documentation site** — a React+Vite application that uses MDX for content. Pages follow a consistent template (`Overview → Anatomy → Behaviour → Variants → Theming → Motion → Specs → Accessibility → Tokens/API → Code → Do/Don’t → Related`).
* **Design tokens** — a single JSON file (`design/tokens.json`) defines colour roles, typography scales, spacing, radii, elevation and motion. A build script converts these into CSS custom properties and TypeScript definitions.
* **Component library** — a set of reusable React components styled with Tailwind CSS and connected to the design tokens.  
  Initial v0.1 includes a `Button` component to prove out the pipeline. Additional components will be added in subsequent phases.

## Quality standards

* **Accessibility:** All components and examples must meet WCAG 2.2 AA contrast and focus requirements. Use semantic HTML, ARIA attributes and keyboard interactions. Automated a11y checks (axe) will run on each example.
* **Type safety:** Strict TypeScript is mandatory. Public APIs must not contain `any` types.
* **Code quality:** Linting (ESLint) and formatting (Prettier) rules are defined in the repository. Husky hooks will enforce them at commit time.
* **Tests:** Unit tests for logic and critical UI behaviours (using Vitest). End‑to‑end smoke tests for key flows (using Playwright) will be added in later phases.
* **Documentation completeness:** Each component and foundation page must fill out all sections of the page template. Examples must demonstrate variants, states and theming. Code samples must be runnable and up to date.
* **Tokens source of truth:** `design/tokens.json` is the master file. Any changes to colour palettes, typography sizes or other primitives must be made here and propagated via the build script.

## Deliverables

### v0.1 (this baseline)

* Repository structure with workspaces for packages and documentation.
* Draft design tokens file with a handful of sample colours, typographic styles and spacing values.
* A build script (`scripts/build‑tokens.ts`) that reads the tokens and outputs a CSS file containing custom properties.
* Minimal Tailwind configuration referencing the design tokens.
* Documentation site skeleton with Vite+React and MDX support. Includes a home page and a sample foundation page for colours.
* A placeholder `Button` component in `packages/ui` demonstrating how to consume tokens.
* A README with setup instructions and this development contract.

### Future phases

Future releases will add:

* Comprehensive foundations (colour, type, motion, spacing, elevation, shape, states, content style).
* A growing component catalogue (inputs, feedback, surfaces, navigation, status & metadata).  
  Each component will have full documentation and live examples.
* Pattern guidance (navigation, forms, tables, search, feedback, empty states, etc.).
* Automated accessibility tests and visual regression checks in CI.
* Migration guides, changelog and versioning strategy.
* Resource hub with Figma files, icon sets and starter repositories.

## Limitations

* **No hidden features or overselling:** Only the features described here are guaranteed. Any additional features or components will be negotiated and scheduled as part of future phases.
* **External dependencies:** The initial baseline code references packages such as React, Vite and Tailwind. These dependencies are declared but not installed – you must run `npm install` yourself.  
* **No dynamic content for v0.1:** The docs site currently displays static MDX pages and does not include a search index, internationalisation or versioning. These capabilities will be added later.

## Sign‑off

This contract is agreed by the development team and stakeholders. Revisions may be made as scope and requirements evolve. All future work will adhere to the principles and standards set out herein.
