# Lumaia Design System

This repository hosts the source code for the **Lumaia** design‑system and its documentation site.  
It is structured as a monorepo with workspaces for the component library, design tokens and the docs site.  

## Requirements

* **Node.js** version 20 or newer (see the `.nvmrc` in the project root).  
* **npm** for dependency management.  

## Getting started

1. **Install dependencies**. From the root of the repository run:

   ```sh
   npm install
   ```

   This will install all dependencies for the root as well as each workspace.

2. **Start the documentation site**. To spin up a local development server for the docs site run:

   ```sh
   npm run docs:dev
   ```

   This uses [Vite](https://vitejs.dev/) to compile the React application at `docs/site`.  
   The development server will open at `http://localhost:5173` by default. Any changes to MDX or component source will hot reload.

3. **Build the documentation for production**. To create a static build of the docs site run:

   ```sh
   npm run docs:build
   ```

4. **Generate CSS variables from the design tokens**. The design tokens live in `design/tokens.json` and are the source of truth for colour, typography, spacing and motion values used across the system.  
   Run the following command to transform the JSON into a CSS file containing custom properties:

   ```sh
   npm run tokens:build
   ```

   The generated CSS will be written to `packages/tokens/css/variables.css`.  
   You can import this file in your application or component library to apply the design tokens at runtime.

## Repository structure

The monorepo is organised into a few top‑level directories:

| Path | Description |
| --- | --- |
| `docs/` | Contains the code for the documentation site, including MDX pages, React components and the Vite configuration. |
| `design/` | Houses the master `tokens.json` file. This JSON is the single source of truth for colours, typography scales, spacing, radius, elevation, motion etc. |
| `scripts/` | Utility scripts used during development, such as generating CSS variables from the tokens file. |
| `packages/` | Workspace packages. At present this includes a placeholder UI package and a tokens package. Future releases will add more packages as the system evolves. |

## Next steps

This baseline provides a skeleton for the design system and its documentation.  
In future releases you will flesh out the foundations (colour, typography, motion, spacing), expand the component catalogue and add pattern guidance.  
Please refer to the [Development Contract](CONTRACT.md) and the high‑level plan (stored in the project management tooling) for additional details on scope and milestones.
