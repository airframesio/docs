# Documentation Website

This website is built using [Docusaurus 3](https://docusaurus.io/), a modern static website generator.

[![Contributors](https://img.shields.io/github/contributors/airframesio/docs)](https://github.com/airframesio/docs/graphs/contributors)
[![Activity](https://img.shields.io/github/commit-activity/m/airframesio/docs)](https://github.com/airframesio/docs/pulse)
[![Discord](https://img.shields.io/discord/1067697487927853077?logo=discord)](https://discord.gg/8Ksch7zE)

### Installation

```
$ yarn
```

### Local Development

```
$ yarn start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Build

```
$ yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## API Reference (OpenAPI spec)

The `/api` section and the interactive `/api-reference` page are driven by the
OpenAPI spec, which is **generated from the `airframesio/api-server` code** — do
not hand-edit it. The spec lives in **two** places and both must be updated
together:

- `api/openapi.yaml` — the download link + reference under `/api`.
- `static/api/openapi.yaml` — served at `/api/openapi.yaml`, which the
  `swagger-ui-react` page (`src/pages/api-reference.js`) loads. If this copy is
  missing, the interactive reference 404s.

To refresh after API changes, in the api-server repo run `npm run openapi:generate`,
using the **deployed release** as your source. From this repository, assuming
the repositories are siblings, refresh the two files and verify them together.

```sh
cp ../api-server/openapi.yaml api/openapi.yaml
cp ../api-server/openapi.yaml static/api/openapi.yaml
yarn check:api ../api-server/openapi.yaml
yarn build
```

The offline build checks that the two copies match and verifies operation IDs,
path parameters, success responses, local references and routes in the method tables and Bash curl
examples in the changes, examples and authentication guides. Review changes to schemas, authorization and query parameters
as well as new paths. Update `api/changes.md` and runnable examples together.

## Deployment

Netlify builds https://docs.airframes.io from `main`. Check the deploy preview before merging.
