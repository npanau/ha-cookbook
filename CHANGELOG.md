# Changelog

Changes waiting for the next release are listed under **Unreleased**; they become the GitHub release notes
when a version is published. Earlier versions: see the [GitHub releases](https://github.com/npanau/ha-cookbook/releases).

## 0.1.7

### Changed

- In the recipe editor, step boxes grow with their text, including steps filled in by an import or when editing
  a recipe, and start two lines high.

### Maintenance

- Frontend dev dependency: Vite 8.4.6 (#15)

## 0.1.6

### Fixed

- *Keep screen on* had no effect with an `http://` address: browsers let the screen sleep during a muted
  video. The invisible video is no longer muted (its sound track is silent).

### Maintenance

- astral-sh/setup-uv action 10.4.2 (#13)
- Frontend dev dependencies: Playwright 1.66.1, TypeScript 7.1.2, Vite 8.4.4 (#14)

## 0.1.5

### Changed

- A single *New recipe* button: the import from a URL is now offered at the top of the new recipe
  form (*Import from a website*), where it can't be missed, instead of a separate *Import* button next
  to it. Importing after typing part of a recipe asks before replacing it.

## 0.1.4

### Changed

- *Keep screen on* is now available with an `http://` address too (such as the internal URL of the Home
  Assistant app at home), where browsers have no Screen Wake Lock: the panel plays a tiny invisible, muted
  video instead. It also takes over when the wake lock is refused (battery saver).

### Documentation

- Screenshots in the README (`make screenshots` regenerates them on the throwaway E2E Home Assistant).

### Maintenance

- astral-sh/setup-uv action 10.4.0 (#11)
- Frontend dev dependencies: Vite 8.4.0, Vitest 5.1.2 (#12)

## 0.1.3

### Fixed

- After the connection to Home Assistant was lost (phone asleep, network change), the panel showed
  "Something went wrong: [object Object]". It now waits for the connection to come back and reloads the
  current page silently; an error is only shown if that reload fails.
- Pages left open for a long time (wall tablet) reload their data before the signed photo links expire.
- Error messages are readable and translated for every kind of error (lost connection, HTTP error of the
  photo upload…); the full error is logged in the browser console.

### Maintenance

- recipe-scrapers 15.14.0 (#10)
- Node.js 26 for the frontend tooling (`.nvmrc`, Docker `frontend` service) (#7)
- Frontend dev dependencies: Playwright 1.65, Vite patch update (#5)
- Python 3.15 image for the synthetic recipe site used by the E2E tests (#6)
- Frontend dev dependencies: Playwright 1.65.1, Vite 8.3.8 (#8)
- Frontend dev dependency: Vitest 5.1.1 (#9)
