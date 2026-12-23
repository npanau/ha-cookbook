<img src="custom_components/cookbook/brand/icon@2x.png" alt="" width="96" align="right">

# Cookbook for Home Assistant

*[Version française](README.fr.md)*

A recipe manager that lives in a Home Assistant sidebar panel. No extra account: it uses Home Assistant users.

> First release (0.1): feedback and bug reports are welcome in the issues.

## Screenshots

<img src="https://raw.githubusercontent.com/npanau/ha-cookbook/main/docs/screenshots/en-list.jpg" alt="Recipe list with category filters" width="100%">

<img src="https://raw.githubusercontent.com/npanau/ha-cookbook/main/docs/screenshots/en-recipe.jpg" alt="Recipe sheet with ingredients and steps" width="62%"> <img src="https://raw.githubusercontent.com/npanau/ha-cookbook/main/docs/screenshots/en-mobile.jpg" alt="Recipe on a phone, dark theme" width="30%">

<details>
<summary>Editor</summary>

<img src="https://raw.githubusercontent.com/npanau/ha-cookbook/main/docs/screenshots/en-editor.jpg" alt="Recipe editor" width="100%">

</details>

## Installation (HACS custom repository)

[![Open your Home Assistant instance and open this repository in HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=npanau&repository=ha-cookbook&category=integration)

1. Click the button above (it adds the repository to HACS), or HACS → ⋮ → *Custom repositories* → add
   `https://github.com/npanau/ha-cookbook` (type *Integration*).
2. Install **Cookbook**, then restart Home Assistant.
3. *Settings → Devices & services → Add integration → Cookbook*.

## Importing a recipe from a URL

*New recipe* starts with an *Import from a website* card: paste the address of a recipe page and the
editor is filled with it, so you can check and fix it before saving. Nothing is saved until you do.

- Parsing is done by [recipe-scrapers](https://github.com/hhursev/recipe-scrapers), which knows
  [hundreds of sites](https://docs.recipe-scrapers.com/getting-started/supported-sites/) (Marmiton
  included). Other sites work when their pages describe the recipe with schema.org data, which most
  recipe sites and blogs do; the result may then be less complete.
- **First start after installing or updating**: Home Assistant downloads recipe-scrapers and its
  dependencies (about fifteen packages, including `lxml`). This can take a minute.
- **The page is downloaded by your Home Assistant**, not by your browser: the site sees your Home
  Assistant's address. Addresses of the local network (`192.168.x.x`, `localhost`…) are refused, so
  that the integration cannot be used to probe your network.
- Sites change their pages from time to time, which can break their import until recipe-scrapers is
  updated: keep the integration up to date.

## Photos

One photo per recipe, taken or chosen from the editor (or imported with the recipe). Photos are resized
and stored in your Home Assistant (`/config/cookbook/images/`, included in backups), with **all metadata
removed** — a phone photo can carry the GPS position of where it was taken. They are only shown to
logged-in Home Assistant users.

## Keeping the screen on while cooking

On a recipe, *Keep screen on* stops the phone or tablet from going to sleep. Over **HTTPS**, it uses the
browser's Screen Wake Lock. With an `http://` address (often the *internal URL* the Home Assistant app
switches to on your home Wi-Fi), browsers do not offer it: the panel then plays a tiny invisible, silent
video, which keeps the screen on the same way. On Android, this may interrupt the music of another app.

## Development

Requirements: Docker, Node 24+, [uv](https://docs.astral.sh/uv/).

```sh
make up          # HA dev instance (http://localhost:8123) + frontend watch in Docker
# or: make up-ha && make watch   (frontend watch on the host)
make seed        # replace the dev recipes with demo ones (dev/fixtures/recipes.json)
make restart-ha  # after a Python change
make test lint   # pytest + Vitest, ruff
make e2e         # Playwright end-to-end tests on a throwaway HA (port 8124)
make build       # production bundle, to commit
```

## License

[MIT](LICENSE)
