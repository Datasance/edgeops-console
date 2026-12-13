# EdgeOps Console

The web console for Eclipse ioFog and Datasance PoT clusters: a static React and TypeScript app built with Vite. The Controller embeds the production `build/` folder and injects `window.controllerConfig` at runtime.

## Layout

```
src/main.tsx, src/App.tsx   entry
src/Nodes, src/Workloads, src/Catalog, src/MessageBus, src/AccessControl, src/Identity, src/Events, src/Dashboard
                            feature areas
src/config/distribution.ts  all flavour branding (Datasance or ioFog)
src/lib/                    shared logic (constants, http, network topology, NATS rules, ...)
src/components/, src/hooks/, src/Theme/, src/styles/
config/                     controller-config.dev.js / .prod.js
docs/user-guide/            user guide
```

## Build and test

- Node: `.nvmrc` (24). Install with `npm install --legacy-peer-deps`.
- Develop: `npm run start-dev` (port 3000; login at `/#/login`).
- Build: `npm run build:datasance` or `npm run build:iofog`; `npm run preview` serves the last build.
- Gates (CI): `npm run lint` (ESLint 9, `eslint.config.mjs`), `npm test` (Vitest), `npx better-npm-audit audit` (all dependencies, dev included).

## Rules

- Branch from `develop`; pull requests target `develop`.
- The flavour is fixed at build time through `VITE_DISTRIBUTION`. Branding lives only in `src/config/distribution.ts` and `public/branding/`; never branch on flavour elsewhere.
- YAML `apiVersion`: export and display use the flavour's canonical group; import accepts both `datasance.com/v3` and `iofog.org/v3`. Constants are in `src/lib/constants/`.
- The app reads only the documented `window.controllerConfig` contract (`publicUrl`, `auth.*`). Don't add new runtime config without a matching Controller change.
- Bump the version in `package.json` for releases only; the Controller pins the console version it embeds.
- Comments and UI text stay in product terms.

## Security

Never commit tokens, credentials or real controller URLs in config files. Auth flows (embedded or external OIDC) are security-sensitive: add tests when changing them.
