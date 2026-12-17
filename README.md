# EEA Datahub

This repository contains the frontend for the EEA Datahub.

## Technology Stack

- Angular `22` (application and libraries)
- TypeScript `6.0`
- Optimus UI `2.0` + Optimus theming
- Tailwind CSS `4.1` + `@openng/optimus-ui-tailwindcss`
- `@ngx-translate` for i18n

## Local Development

### Prerequisites

- Node.js `v24.24.0`
- npm

### GeoCat packages

The GeoNetwork frontend library and API client are installed from GitHub Packages as `@geocat/frontend-library` and `@geocat/frontend-api-client`. The `.npmrc` points the `@geocat` scope at that registry. Set `GITHUB_PACKAGES_AUTH_TOKEN` to a GitHub personal access token (classic) with the `read:packages` scope before installing:

```sh
export GITHUB_PACKAGES_AUTH_TOKEN=<your token>
```

### Use a local build of the library

- Make sure to run `nvm use` and confirm node v24.24.0 is used in this project repo. `npm link` keeps its links per Node version, so run the `npm link` steps below with v24.24.0 in both repos.
- build all packages in your local copy of the GeoCat frontend repo: `npm run build`
- in your local copy of the GeoCat frontend repo navigate to: `dist/gn-library` and run `npm link`. Do the same for `dist/gn-api-client`. This should create two symlinks - frontend-library and frontend-api-client - in `<user-home-dir>/.nvm/versions/node/<node_version>/lib/node_modules/@geocat`.
- in your local copy of this repo run: `npm link @geocat/frontend-library @geocat/frontend-api-client`
- confirm your local copy of this project builds without errors

### Setup and Run

```sh
nvm use
npm install --legacy-peer-deps
npm run build
npm run start
```

Note: for installing packages, the `--legacy-peer-deps` option is used to workaround the following npm error: `Cannot read properties of null (reading 'edgesOut')`.

App runs at `http://localhost:4200`.

### Verify the Build

Verify the build by:

- making sure the app builds: `npm run build`
- running the format check: `npm run build:check`

Run both before pushing to confirm the build and formatting are clean.

### Useful Commands

| Command                       | Description                                   |
| ----------------------------- | --------------------------------------------- |
| `npm run start`               | Start dev server at `http://localhost:4200`   |
| `npm run build`               | Full production build                         |
| `npm run build:check`         | Format check                                  |
| `npm run prettier`            | Auto-format all source files                  |
| `npm run format:check`        | Check formatting without modifying files      |
| `npm run test`                | Run unit tests (interactive)                  |

## API Endpoint Configuration

Angular dev server proxy is configured in `proxy.config.js`.

Example:

```js
'/geonetwork': {
  target: 'https://your-geonetwork-host.example.com/',
  secure: true,
  logLevel: 'debug',
  changeOrigin: true,
}
```

Environment base path is configured in `src/environments/environment.ts`:

```ts
export const environment = {
  production: false,
  geonetworkApiUrl: '/geonetwork',
  collectionId: 'your-ogc-api-records-collection-id',
};
```

`collectionId` is the OGC API - Records collection the search and record pages query. `app.config.ts` provides it to the library through the `COLLECTION_ID` token.

Additional environment files (`environment.prod.ts`) are selected through the `production`, build configurations in `angular.json`.

The production build uses `/catalogue`, the GeoNetwork 5 context path in the `sdi-catalogue` Helm chart. At startup the app first reads `geonetworkApiUrl` and `collectionId` from `config.json`, served by the Docker image, and only falls back to the environment file when it is missing, for example with `ng serve`.

## EEA Website Content

The header navigation and the footer links are lists kept in `src/app/eea-website/eea-website-links.ts`. They copy the EEA Datahub's links from `https://www.eea.europa.eu/++api++/en/datahub/@navigation` and `.../datahub/@actions`, and the app never calls the EEA website for them. When EEA changes those links, update the lists. Copernicus data and Statistical data under Featured data are the exception: they open the Datahub's own pages.

The labels come from the `find.header.navigation` and `find.footer.links` translations, keyed by the page name or link id. A link added to the lists shows its English name until it gets a translation. The header leaves out the EEA Datahub About page, which EEA asked to drop.

The landing page's At a glance tiles are a fixed list in `src/app/topic-tiles/topic-tiles.ts`. The five topic tiles open the Datahub results for their EEA topics, and Copernicus and Statistical data open the Datahub's featured data pages. The tiles show copies of the matching EEA website pages' images from `public/images/at-a-glance`, and their labels come from the `find.landing.atAGlance.topics` translations.

## Featured Data Pages

`/featured-data/copernicus-data` and `/featured-data/statistical-data` show the search page for a set of series, with the page's title and description from the `find.featuredData` translations. Statistical data reads the catalogue's `eea-statistical-data` collection. Copernicus data lists the series in `src/app/copernicus-series.ts` until the catalogue has a collection for them (GeoCat/frontend#297). The pages are set in `src/app/featured-data.ts`, and each keeps its own search, apart from `/search`.

## Docker Image

The `Dockerfile` builds the app and serves it with nginx on port 8080. It is deployed by the `sdi-catalogue` Helm chart, where Apache proxies the site root to it (`datahub.enabled`), while GeoNetwork stays under `/catalogue`.

```sh
docker build --secret id=npm_token,env=GITHUB_PACKAGES_AUTH_TOKEN -t eea-datahub .
docker run --rm -p 8080:8080 eea-datahub
```

The token is passed as a BuildKit secret, taken from `GITHUB_PACKAGES_AUTH_TOKEN` in your environment (see [GeoCat packages](#geocat-packages)), so it is not stored in the image or the build cache.

The container is configured with environment variables:

| Variable                   | Default                                | Description                                                                                                                                 |
| -------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `GEONETWORK_API_URL`       | `/catalogue`                           | GeoNetwork 5 base path or URL used by the UI to call its API, served in `/config.json`                                                      |
| `GEONETWORK_COLLECTION_ID` | `d1bd08f0-16ac-47c3-b581-2e8db715530b` | OGC API - Records collection used by the UI and the sitemap, served in `/config.json`                                                       |
| `GEONETWORK_INTERNAL_URL`  | empty                                  | GeoNetwork 5 base URL that nginx can reach, e.g. `http://gn5.<namespace>.svc.cluster.local:8080/catalogue`. Use a fully qualified host name |

```sh
docker run --rm -p 8080:8080 -e GEONETWORK_API_URL=/geonetwork eea-datahub
```

`/sitemap.xml` lists the series records of the collection, from the GeoNetwork OGC API - Records `f=sitemap` output. When `GEONETWORK_INTERNAL_URL` is set, nginx proxies it and answers with a 200, as search engines expect. When it is empty, it redirects to the same URL under `GEONETWORK_API_URL`.

Jenkins builds and pushes `eeacms/eea-datahub` on every branch push (see `Jenkinsfile`). Images from `main` are tagged with the first 8 characters of the commit, and other branches with `<branch>-<commit>`. The token comes from the `eea-datahub-github-packages-token` Jenkins credential.

## Theming

Theme tokens are defined in `src/app/app.theme.ts` and layered on Optimus Aura.
`src/styles.css` maps them to Tailwind colours and type sizes and holds the line heights and the page width.
Roboto is self-hosted from `@fontsource/roboto`.
