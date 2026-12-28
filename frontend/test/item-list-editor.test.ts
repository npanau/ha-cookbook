import { afterEach, describe, expect, it, vi } from "vitest";
import { CookbookItemListEditor, type ItemListLabels } from "../src/components/item-list-editor";
import type { RecipeItem } from "../src/types";
import { $, $$, mount, settle } from "./helpers";

const labels: ItemListLabels = {
  itemPlaceholder: "item",
  sectionPlaceholder: "section",
  addItem: "add",
  addSection: "add section",
  moveUp: "up",
  moveDown: "down",
  remove: "remove",
  drag: "drag",
};

async function editor(items: RecipeItem[] = [], props: Record<string, unknown> = {}) {
  const el = await mount<CookbookItemListEditor>("cookbook-item-list-editor", { items, labels, ...props });
  const changes: RecipeItem[][] = [];
  el.addEventListener("items-changed", (e) => changes.push((e as CustomEvent).detail.items));
  return { el, changes };
}

const fields = (el: Element) => $$<HTMLInputElement>(el, "input, textarea");
const texts = (el: Element) => fields(el).map((f) => f.value);

function key(field: HTMLElement, key: string, options: KeyboardEventInit = {}) {
  field.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...options }));
}

function paste(field: HTMLElement, text: string) {
  const event = new Event("paste", { bubbles: true, cancelable: true }) as ClipboardEvent;
  Object.defineProperty(event, "clipboardData", { value: { getData: () => text } });
  field.dispatchEvent(event);
  return event;
}

describe("item list editor", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("starts with one empty line", async () => {
    const { el } = await editor();
    expect(texts(el)).toEqual([""]);
  });

  it("emits items while typing", async () => {
    const { el, changes } = await editor();
    const input = fields(el)[0];
    input.value = "200 g de farine";
    input.dispatchEvent(new Event("input"));
    expect(changes.at(-1)).toEqual([{ text: "200 g de farine", section: null }]);
  });

  it("adds a line on Enter and focuses it", async () => {
    const { el } = await editor([{ text: "farine", section: null }]);
    key(fields(el)[0], "Enter");
    await settle(el);
    expect(texts(el)).toEqual(["farine", ""]);
    expect(el.shadowRoot!.activeElement).toBe(fields(el)[1]);
  });

  it("removes an empty line on Backspace", async () => {
    const { el, changes } = await editor([{ text: "farine", section: null }]);
    key(fields(el)[0], "Enter");
    await settle(el);
    key(fields(el)[1], "Backspace");
    await settle(el);
    expect(texts(el)).toEqual(["farine"]);
    expect(changes.at(-1)).toEqual([{ text: "farine", section: null }]);
  });

  it("splits a multi-line paste into several lines", async () => {
    const { el, changes } = await editor([{ text: "sel", section: null }]);
    const event = paste(fields(el)[0], "- 200 g de farine\n- 2 œufs");
    await settle(el);
    expect(event.defaultPrevented).toBe(true);
    expect(texts(el)).toEqual(["sel 200 g de farine", "2 œufs"]);
    expect(changes.at(-1)).toHaveLength(2);
  });

  it("lets a single-line paste through", async () => {
    const { el } = await editor();
    expect(paste(fields(el)[0], "farine").defaultPrevented).toBe(false);
  });

  it("moves lines with the arrow buttons", async () => {
    const { el, changes } = await editor([
      { text: "a", section: null },
      { text: "b", section: null },
    ]);
    expect($<HTMLButtonElement>(el, ".up")!.disabled).toBe(true);
    $$<HTMLButtonElement>(el, ".up")[1].click();
    await settle(el);
    expect(texts(el)).toEqual(["b", "a"]);
    expect(changes.at(-1)!.map((i) => i.text)).toEqual(["b", "a"]);
  });

  it("survives a drag-and-drop (Sortable moves the DOM node itself)", async () => {
    const { el, changes } = await editor([
      { text: "a", section: null },
      { text: "b", section: null },
      { text: "c", section: null },
    ]);
    const sortable = (el as unknown as { sortable: { option(name: string): ((e: unknown) => void) | undefined } }).sortable;
    const list = $(el, "ol")!;
    const items = $$(el, "li");

    // Drag "c" above "a", as Sortable does: move the <li>, then fire onEnd.
    sortable.option("onStart")?.({ item: items[2] });
    list.insertBefore(items[2], items[0]);
    sortable.option("onEnd")!({ oldIndex: 2, newIndex: 0, item: items[2], from: list });
    await settle(el);
    expect(texts(el)).toEqual(["c", "a", "b"]);
    expect(changes.at(-1)!.map((i) => i.text)).toEqual(["c", "a", "b"]);

    // The list keeps working afterwards (Lit's markers are intact).
    key(fields(el)[2], "Enter");
    await settle(el);
    expect(texts(el)).toEqual(["c", "a", "b", ""]);
    $$<HTMLButtonElement>(el, ".down")[0].click();
    await settle(el);
    expect(texts(el)).toEqual(["a", "c", "b", ""]);
  });

  it("adds sections that apply to the following lines", async () => {
    const { el, changes } = await editor([{ text: "sel", section: null }]);
    $<HTMLButtonElement>(el, ".add-section")!.click();
    await settle(el);
    const section = fields(el)[1];
    section.value = "Pâte";
    section.dispatchEvent(new Event("input"));
    key(section, "Enter");
    await settle(el);
    const item = fields(el)[2];
    item.value = "farine";
    item.dispatchEvent(new Event("input"));
    expect(changes.at(-1)).toEqual([
      { text: "sel", section: null },
      { text: "farine", section: "Pâte" },
    ]);
  });

  it("numbers steps and uses textareas when multiline", async () => {
    const { el } = await editor(
      [
        { text: "Mélanger", section: "Appareil" },
        { text: "Cuire", section: null },
      ],
      { multiline: true, numbered: true },
    );
    expect($$(el, ".number").map((n) => n.textContent)).toEqual(["1", "2"]);
    expect($$(el, "textarea")).toHaveLength(2);
  });

  it("does not rebuild its lines when the parent echoes its own items", async () => {
    const { el } = await editor();
    el.addEventListener("items-changed", (e) => (el.items = (e as CustomEvent).detail.items));
    const input = fields(el)[0];
    input.value = "x";
    input.dispatchEvent(new Event("input"));
    key(input, "Enter");
    await settle(el);
    // The new empty line survives (rebuilding from items would have dropped it).
    expect(texts(el)).toEqual(["x", ""]);
  });

  it("reloads its lines when the parent gives new items", async () => {
    const { el } = await editor([{ text: "a", section: null }]);
    el.items = [{ text: "z", section: null }];
    await settle(el);
    expect(texts(el)).toEqual(["z"]);
  });

  it("leaves step textareas to the browser when it sizes them to their text", async () => {
    // happy-dom answers yes to any CSS.supports(): this test runs the native path.
    expect(CookbookItemListEditor.nativeFieldSizing).toBe(true);
    const { el } = await editor([{ text: "a\nlong\nstep", section: null }], { multiline: true });
    expect($<HTMLTextAreaElement>(el, "textarea")!.style.height).toBe("");
  });

  it("sizes step textareas to their text when loaded, not only when typing (fallback)", async () => {
    CookbookItemListEditor.nativeFieldSizing = false;
    // happy-dom has no layout: a textarea "needs" 20 px per line of text, plus 2 px of borders.
    const lines = (field: HTMLTextAreaElement) => Math.max(2, field.value.split("\n").length);
    vi.spyOn(HTMLTextAreaElement.prototype, "scrollHeight", "get").mockImplementation(function (this: HTMLTextAreaElement) {
      return lines(this) * 20;
    });
    vi.spyOn(HTMLTextAreaElement.prototype, "clientHeight", "get").mockReturnValue(100);
    vi.spyOn(HTMLTextAreaElement.prototype, "offsetHeight", "get").mockReturnValue(102);
    try {
      const { el } = await editor(
        [
          { text: "short", section: null },
          { text: "a\nlong\nstep\nhere", section: null },
        ],
        { multiline: true },
      );
      const [short, long] = $$<HTMLTextAreaElement>(el, "textarea");
      expect(short.getAttribute("rows")).toBe("2");
      expect(short.style.height).toBe("42px");
      expect(long.style.height).toBe("82px");

      long.value = "a\nb\nc\nd\ne";
      long.dispatchEvent(new Event("input"));
      await settle(el);
      expect(long.style.height).toBe("102px");
    } finally {
      CookbookItemListEditor.nativeFieldSizing = true;
      vi.restoreAllMocks();
    }
  });
});
