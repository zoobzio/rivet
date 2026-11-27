# rivet

A pnpm monorepo: two Nuxt apps over one shared layer, built on
framework-free packages.

```
apps/web             the site                        http://localhost:3000
apps/admin           the admin app                   http://localhost:3001
integrations/nuxt    @rivet/nuxt: the Nuxt layer both apps extend
packages/*           the framework-free packages, see packages/README.md
tools/docker         the image `compose.yaml` runs the apps in
```

## Develop

Node 24 and pnpm 10.

```sh
pnpm install     # installs, and builds every package through its `prepare`
pnpm dev         # both apps, each on a Postgres in the process (pglite)
make up          # the same in Docker, on the Postgres of compose.yaml
```

`make help` lists the rest: `lint`, `format`, `typecheck`, `test`,
`coverage`, `check`, `ci`.

## Layout of an app

An app, and the layer, are held to a layer DAG by oxlint
(`packages/toolbox/src/oxlint/nuxt.json`): under `app/`, `types` →
`constants` → `utils` → `composables` → `components` → `pages`/`layouts`;
under `server/`, `types` → `constants` → `utils` → `composables` →
`api`/`routes`. Nothing is auto-imported: a file names what it uses, from
`#imports`, `#components`, `~/…` or `~~/server/…`.
