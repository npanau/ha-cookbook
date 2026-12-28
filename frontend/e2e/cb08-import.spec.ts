import { expect, test } from "./fixtures";

// Pages served by the recipes-site container of the E2E Docker; the query makes the
// source URL unique per test (tests run in parallel on the same HA).
const SITE = "http://recipes-site:8000";

test("CB08 : importer une recette depuis une URL", async ({ cookbook, uid }) => {
  const { page } = cookbook;
  const url = `${SITE}/tarte-aux-poires.html?t=${uid}`;
  // Single entry point: "New recipe" offers the import at the top of the empty form.
  await cookbook.goto();
  const top = cookbook.panel.locator("cookbook-recipe-list .top");
  await expect(top.getByRole("button")).toHaveCount(1);
  await top.getByRole("button", { name: "Nouvelle recette" }).click();
  await expect(page).toHaveURL(/\/cookbook\/new$/);

  const view = cookbook.panel.locator("cookbook-recipe-import");
  const card = view.locator("section.import");
  await expect(card.getByRole("heading", { name: "Importer depuis un site" })).toBeVisible();
  await card.getByRole("textbox", { name: "Adresse de la recette" }).fill(url);
  await card.getByRole("button", { name: "Importer", exact: true }).click();

  // Preview = the editor, prefilled; the marketing suffix of the title is removed.
  const editor = view.locator("cookbook-recipe-editor");
  await expect(card).toHaveCount(0);
  await expect(editor.locator('input[name="name"]')).toHaveValue("Tarte aux poires et amandes");
  await expect(editor.getByRole("status")).toContainText("Importée depuis recipes-site");
  await expect(editor.locator('input[name="servings"]')).toHaveValue("6");
  await expect(editor.locator('input[name="prep_time"]')).toHaveValue("25");
  await expect(editor.locator("cookbook-item-list-editor.ingredients li.item input")).toHaveCount(4);
  // Imported steps are sized to their text: the long one shows all its lines, taller than a short one.
  const steps = editor.locator("cookbook-item-list-editor.steps li.item textarea");
  await expect(steps).toHaveCount(4);
  const size = (i: number) =>
    steps.nth(i).evaluate((field: HTMLTextAreaElement) => ({ visible: field.clientHeight, needed: field.scrollHeight }));
  await expect.poll(async () => (await size(2)).visible).toBeGreaterThan((await size(0)).visible);
  const long = await size(2);
  expect(long.needed).toBeLessThanOrEqual(long.visible);

  await editor.locator('input[name="name"]').fill(`Tarte aux poires ${uid}`);
  await editor.getByRole("button", { name: "Enregistrer" }).click();

  const sheet = cookbook.sheet();
  await expect(sheet.getByRole("heading", { level: 1 })).toHaveText(`Tarte aux poires ${uid}`);
  await expect(sheet.locator(".count")).toHaveText("6 personnes");
  await expect(sheet.locator(".ingredients .item-text")).toContainText(["100 g de poudre d'amandes"]);
  await expect(sheet.getByRole("link", { name: "Voir la recette d'origine" })).toHaveAttribute("href", url);
  // The photo of the page was downloaded by HA and is served from HA.
  const hero = sheet.locator("img.hero");
  await expect(hero).toHaveAttribute("src", /\/api\/cookbook\/images\/\w+\/large\.webp\?authSig=/);
  await expect.poll(() => hero.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);

  // The same address again: no second copy, the existing recipe is pointed out.
  await cookbook.goto(`/import?url=${encodeURIComponent(url)}`);
  await expect(view.locator(".duplicate")).toContainText(`déjà dans le livre : « Tarte aux poires ${uid} »`);
  await expect(editor.locator('input[name="name"]')).toHaveValue("");
  await view.getByRole("button", { name: "Voir la recette" }).click();
  await expect(sheet.getByRole("heading", { level: 1 })).toHaveText(`Tarte aux poires ${uid}`);

  // Typing the same source URL by hand is refused too.
  await cookbook.goto("/new");
  const manual = cookbook.editor();
  await manual.locator('input[name="name"]').fill(`Copie ${uid}`);
  await manual.locator('input[name="source_url"]').fill(url);
  await manual.getByRole("button", { name: "Enregistrer" }).click();
  await expect(manual.getByRole("alert")).toContainText(`Une autre recette a déjà cette URL source : « Tarte aux poires ${uid} »`);
  await expect(page).toHaveURL(/\/cookbook\/new$/);
});

test("CB08 : page sans recette", async ({ cookbook, uid }) => {
  await cookbook.goto(`/import?url=${encodeURIComponent(`${SITE}/accueil.html?t=${uid}`)}`);
  const view = cookbook.panel.locator("cookbook-recipe-import");
  await expect(view.getByRole("alert")).toHaveText("Aucune recette n'a été trouvée sur cette page.");
});

test("CB08 : quitter l'aperçu sans l'enregistrer demande confirmation", async ({ cookbook, uid }) => {
  await cookbook.goto(`/import?url=${encodeURIComponent(`${SITE}/tarte-aux-poires.html?t=${uid}`)}`);
  const editor = cookbook.panel.locator("cookbook-recipe-import cookbook-recipe-editor");
  await expect(editor.locator('input[name="name"]')).toHaveValue("Tarte aux poires et amandes");
  await cookbook.panel.getByRole("button", { name: "Retour" }).click();
  await expect(editor.getByRole("alertdialog")).toContainText("Quitter sans enregistrer ?");
});

test("CB08 : importer après avoir commencé la saisie demande confirmation", async ({ cookbook, uid }) => {
  await cookbook.goto("/new");
  const view = cookbook.panel.locator("cookbook-recipe-import");
  const editor = view.locator("cookbook-recipe-editor");
  await editor.locator('input[name="name"]').fill(`Brouillon ${uid}`);

  const card = view.locator("section.import");
  await card.getByRole("textbox", { name: "Adresse de la recette" }).fill(`${SITE}/tarte-aux-poires.html?t=${uid}`);
  await card.getByRole("button", { name: "Importer", exact: true }).click();
  const dialog = view.getByRole("alertdialog");
  await expect(dialog).toContainText("Remplacer votre saisie ?");
  await dialog.getByRole("button", { name: "Annuler" }).click();
  await expect(editor.locator('input[name="name"]')).toHaveValue(`Brouillon ${uid}`);

  await card.getByRole("button", { name: "Importer", exact: true }).click();
  await dialog.getByRole("button", { name: "Remplacer" }).click();
  await expect(editor.locator('input[name="name"]')).toHaveValue("Tarte aux poires et amandes");
});
