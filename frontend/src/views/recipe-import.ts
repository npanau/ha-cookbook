import { LitElement, css, html, nothing } from "lit";
import { CookbookApi, isApiError } from "../api";
import { formatError } from "../errors";
import { type Localize, type MessageKey, getLocalize } from "../i18n";
import { navigate, recipeUrl } from "../router";
import { sharedStyles } from "../styles";
import type { HomeAssistant, RecipeFields, RecipeSummary } from "../types";
import type { CookbookRecipeEditor } from "./recipe-editor";
import "../components/confirm-dialog";
import "./recipe-editor";

const ERROR_CODES = ["invalid_url", "blocked_url", "fetch_failed", "not_a_recipe", "too_large"];

/** "https://www.marmiton.org/recettes/..." -> "marmiton.org". */
export function siteName(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/**
 * New recipe: the editor, with an "import from a website" card at the top. Importing analyzes the
 * page (cookbook/scrape) and fills the editor with the preview — saving it is a normal creation.
 * Served on /new and /import; `?url=...` starts the analysis.
 */
export class CookbookRecipeImport extends LitElement {
  static properties = {
    hass: { attribute: false },
    url: { state: true },
    loading: { state: true },
    error: { state: true },
    draft: { state: true },
    duplicate: { state: true },
    imageUrl: { state: true },
    confirmReplace: { state: true },
  };

  hass!: HomeAssistant;
  url = "";
  loading = false;
  error: string | null = null;
  draft: RecipeFields | null = null;
  duplicate: RecipeSummary | null = null;
  imageUrl: string | null = null;
  /** The editor already holds typed data: asks before replacing it with the imported recipe. */
  confirmReplace = false;

  connectedCallback() {
    super.connectedCallback();
    const url = new URLSearchParams(location.search).get("url");
    if (url) {
      this.url = url;
      void this.analyze();
    }
  }

  private get editor(): CookbookRecipeEditor | null {
    return this.renderRoot.querySelector<CookbookRecipeEditor>("cookbook-recipe-editor");
  }

  /** Same contract as the editor, for the panel's back arrow. */
  requestLeave(target: string) {
    const editor = this.editor;
    if (editor) editor.requestLeave(target);
    else navigate(target);
  }

  private get t(): Localize {
    return getLocalize(this.hass);
  }

  /** Import button: asks first if the form already holds something. */
  private submit() {
    if (!this.url.trim() || this.loading) return;
    if (this.editor?.dirty) this.confirmReplace = true;
    else void this.analyze();
  }

  async analyze() {
    const url = this.url.trim();
    if (!url || this.loading) return;
    this.confirmReplace = false;
    this.loading = true;
    this.error = null;
    this.duplicate = null;
    try {
      const { recipe, image_url, duplicate } = await new CookbookApi(this.hass).scrape(url);
      // One recipe per source URL: an already imported page is not offered again.
      if (duplicate) {
        this.duplicate = duplicate;
      } else {
        this.imageUrl = image_url;
        this.draft = recipe;
      }
    } catch (error) {
      this.error = this.describe(error);
    } finally {
      this.loading = false;
    }
  }

  private describe(error: unknown): string {
    if (isApiError(error) && ERROR_CODES.includes(error.code)) {
      return this.t(`import_error_${error.code}` as MessageKey, { message: error.message });
    }
    return formatError(error, this.t);
  }

  private restart() {
    this.duplicate = null;
    this.error = null;
  }

  protected render() {
    const t = this.t;
    return html`
      <cookbook-recipe-editor
        .hass=${this.hass}
        .draftImageUrl=${this.imageUrl}
        .draft=${this.draft}
        .importedFrom=${this.draft ? siteName(this.draft.source_url ?? this.url) : undefined}
      >
        ${this.draft ? nothing : this.renderImport(t)}
      </cookbook-recipe-editor>
      <cookbook-confirm-dialog
        .open=${this.confirmReplace}
        .heading=${t("import_replace_title")}
        .text=${t("import_replace_text")}
        .confirmLabel=${t("import_replace_confirm")}
        .cancelLabel=${t("cancel")}
        @confirm=${() => void this.analyze()}
        @cancel=${() => (this.confirmReplace = false)}
      ></cookbook-confirm-dialog>
    `;
  }

  private renderImport(t: Localize) {
    return html`<section slot="intro" class="card import">
      <h2><ha-icon icon="mdi:web"></ha-icon>${t("import_recipe")}</h2>
      <p class="muted">${t("import_hint")}</p>
      <form
        @submit=${(e: Event) => {
          e.preventDefault();
          this.submit();
        }}
      >
        <input
          name="url"
          type="url"
          inputmode="url"
          autocomplete="off"
          placeholder="https://www.marmiton.org/recettes/…"
          aria-label=${t("import_url")}
          .value=${this.url}
          ?disabled=${this.loading}
          @input=${(e: Event) => (this.url = (e.target as HTMLInputElement).value)}
        />
        <button class="btn primary analyze" type="submit" ?disabled=${this.loading || !this.url.trim()}>
          <ha-icon icon=${this.loading ? "mdi:timer-sand" : "mdi:web-plus"}></ha-icon>
          ${this.loading ? t("analyzing") : t("import")}
        </button>
      </form>
      ${this.error ? html`<p class="error" role="alert">${this.error}</p>` : nothing}
      ${this.duplicate ? this.renderDuplicate(this.duplicate, t) : nothing}
    </section>`;
  }

  private renderDuplicate(duplicate: RecipeSummary, t: Localize) {
    return html`<div class="duplicate" role="alert">
      <span>${t("duplicate_text", { name: duplicate.name })}</span>
      <span class="duplicate-actions">
        <button class="btn open-duplicate" @click=${() => this.requestLeave(recipeUrl(duplicate.id))}>
          ${t("duplicate_open")}
        </button>
        <button class="btn restart" @click=${this.restart}>${t("import_another")}</button>
      </span>
    </div>`;
  }

  static styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      /* Slotted into the editor: styled here, where it is rendered. */
      .import {
        margin: 0 0 var(--cb-gap);
        padding: 16px;
        border-left: 4px solid var(--primary-color);
      }
      h2 {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 0 0 4px;
        font-size: 18px;
        font-weight: 500;
      }
      h2 ha-icon {
        color: var(--primary-color);
      }
      .import p.muted {
        margin: 0;
      }
      form {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 12px;
      }
      input {
        flex: 1 1 280px;
        min-width: 0;
        box-sizing: border-box;
        padding: 10px 12px;
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        background: var(--card-background-color);
        color: var(--primary-text-color);
        font: inherit;
        font-size: 16px;
      }
      input:focus {
        outline: 2px solid var(--primary-color);
        outline-offset: -1px;
      }
      .btn[disabled] {
        opacity: 0.6;
        cursor: default;
      }
      .error {
        margin: 12px 0 0;
      }
      .duplicate {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin: 16px 0 0;
        padding: 12px 16px;
        box-sizing: border-box;
        border: 1px solid var(--warning-color, #ffa600);
        border-radius: var(--cb-radius);
      }
      .duplicate-actions {
        display: flex;
        gap: 8px;
      }
    `,
  ];
}

if (!customElements.get("cookbook-recipe-import")) {
  customElements.define("cookbook-recipe-import", CookbookRecipeImport);
}
