# packages

The project's own code, framework-free: declared once and built into what
an app imports. A package here knows nothing of Nuxt or of any app. A
package in [`integrations/`](../integrations) fits these to a framework,
and `apps/*` build on that.

| package                       | what it is                                                                                                                  |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| [`@rivet/assets`](assets)     | the static files: images, the stylesheet                                                                                    |
| [`@rivet/database`](database) | the database as SQL — migrations, seeds, queries — built by [bezoar](https://github.com/zoobzio/bezoar) into a typed client |
| [`@rivet/icons`](icons)       | the icons by role, built by [icon-sheets](https://github.com/zoobzio/icon-sheets) into SVG sprites                          |
| [`@rivet/patents`](patents)   | the admin's scopes, roles and issuers, built by [letters-patent](https://github.com/zoobzio/letters-patent)                 |
| [`@rivet/prose`](prose)       | the words: interface messages and pages, built by [prosary](https://github.com/zoobzio/prosary) per locale                  |
| [`@rivet/schema`](schema)     | the shapes the APIs speak, as [zod](https://zod.dev) schemas, and the wire types inferred from them                         |
| [`@rivet/theme`](theme)       | the design tokens, built by [untheme](https://github.com/zoobzio/untheme)                                                   |
| [`@rivet/toolbox`](toolbox)   | the lint, compiler and test configuration every package extends                                                             |
| [`@rivet/utils`](utils)       | the transforms between a database row and an API shape                                                                      |

`@rivet/schema` names what crosses the wire and `@rivet/database` what is
stored; `@rivet/utils` is the one that knows both. `@rivet/toolbox` is a
dev dependency of the TypeScript packages, never a runtime one.

A package that is built writes `.output/` and exports that; the sources
and the kit never reach an app. The build runs from the package's
`prepare` script, so `pnpm install` leaves every package ready.
