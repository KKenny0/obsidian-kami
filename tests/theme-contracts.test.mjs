import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import { parse } from "yaml";

const css = readFileSync(new URL("../theme.css", import.meta.url), "utf8");
const dataTheme = JSON.parse(
  readFileSync(new URL("../data-theme.json", import.meta.url), "utf8"),
);

const settingsSource = css.match(/\/\* @settings\s*([\s\S]*?)\s*\*\//)?.[1];
const sharedSource = css.match(
  /body\.theme-light,\s*body\.theme-dark\s*\{([\s\S]*?)\n\}/,
)?.[1];
const lightSource = css.match(/^body\.theme-light\s*\{([\s\S]*?)\n\}/m)?.[1];
const darkSource = css.match(/(?<!,\n)^body\.theme-dark\s*\{([\s\S]*?)\n\}/m)?.[1];
const printStart = css.indexOf("@media print");
const printEnd = css.indexOf("@media (prefers-reduced-motion", printStart);
const print = css.slice(printStart, printEnd);
const documentRoot = ":is(.markdown-preview-view, .markdown-source-view.mod-cm6)";
const tableRoot = ":is(.markdown-preview-view, .markdown-source-view.mod-cm6 .cm-table-widget)";

function rule(selector) {
  const escapedSelector = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const start = css.search(new RegExp(`${escapedSelector}(?=\\s*[,{])`));
  assert.ok(start >= 0, `missing rule: ${selector}`);
  const braceStart = css.indexOf("{", start);
  const braceEnd = css.indexOf("}", braceStart);
  return css.slice(braceStart + 1, braceEnd);
}

function declarations(source) {
  const values = new Map();
  for (const declaration of source.matchAll(/--([a-z0-9-]+)\s*:\s*([^;]+);/gi)) {
    values.set(declaration[1], declaration[2].replace(/\s+/g, " ").trim());
  }
  return values;
}

const shared = declarations(sharedSource);
const light = declarations(lightSource);
const dark = declarations(darkSource);
const settings = parse(settingsSource);
const standaloneSettings = dataTheme.sections.flatMap(
  (section) => section.settings,
);

test("embedded Style Settings block is valid YAML", () => {
  assert.ok(settingsSource, "theme.css must contain an @settings block");
  assert.equal(settings.name, "Kami Reader");
  assert.equal(settings.id, "kami-reader");
  assert.ok(Array.isArray(settings.settings));
  assert.ok(settings.settings.length > 0);
});

test("embedded and standalone schemas expose calibrated defaults", () => {
  const embeddedSettings = settings.settings.filter(
    (setting) => setting.type !== "heading",
  );
  const embeddedIds = embeddedSettings
    .map((setting) => setting.id)
    .sort();
  const standaloneIds = standaloneSettings
    .map((setting) => setting.id)
    .sort();

  assert.deepEqual(embeddedIds, standaloneIds);

  const embeddedById = new Map(embeddedSettings.map((setting) => [setting.id, setting]));
  const standaloneById = new Map(
    standaloneSettings.map((setting) => [setting.id, setting]),
  );
  for (const id of embeddedIds) {
    assert.deepEqual(embeddedById.get(id), standaloneById.get(id));
  }

  assert.equal(embeddedById.get("font-text-theme").default, "");
  assert.deepEqual(
    (({ min, max, step, default: defaultValue }) => ({ min, max, step, default: defaultValue }))(
      embeddedById.get("line-height-normal"),
    ),
    { min: 1.35, max: 1.95, step: 0.05, default: 1.7 },
  );
  assert.equal(embeddedById.get("file-line-width").default, "680px");
  assert.equal(embeddedById.get("bold-weight").default, "600");
  assert.equal(embeddedById.get("text-accent")["default-light"], "#1B365D");
  assert.equal(embeddedById.get("text-accent")["default-dark"], "#6B9CC7");
  assert.equal(embeddedById.get("text-on-accent")["default-light"], "#FAF9F4");
  assert.equal(embeddedById.get("text-on-accent")["default-dark"], "#141311");
  assert.equal(embeddedById.get("background-primary")["default-light"], "#F6F4EC");
  assert.equal(embeddedById.get("background-primary")["default-dark"], "#1B1A18");
});

test("body typography is unified sans-serif while headings keep Kami voice", () => {
  assert.equal(
    shared.get("font-text-theme"),
    `"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", "Source Han Sans SC", "Noto Sans CJK SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`,
  );
  assert.equal(
    shared.get("font-heading-theme"),
    `"Charter", "Georgia", "TsangerJinKai02", "LXGW WenKai Screen", "LXGW WenKai", "Source Han Serif SC", "Noto Serif CJK SC", "Songti SC", "STSong", "SimSun", serif`,
  );
  assert.equal(shared.get("font-semibold"), "600");
  assert.equal(shared.get("bold-weight"), "600");
  assert.equal(shared.get("file-line-width"), "680px");
  assert.equal(shared.get("file-margins"), "clamp(24px, 4.5%, 48px) clamp(20px, 5%, 56px)");
  assert.equal(shared.get("line-height-normal"), "1.7");
  assert.equal(shared.get("line-height-tight"), "1.25");
  assert.equal(shared.get("line-height-readonly"), "1.55");
  assert.equal(shared.get("p-spacing"), "1.15em");
  assert.equal(shared.get("list-marker-color"), "var(--text-faint)");
  assert.equal(shared.get("tag-border-width"), "0px");
  assert.equal(shared.get("tag-border-color"), "transparent");
});

test("Reading View and Live Preview share the native heading contract", () => {
  const headingVariables = {
    "inline-title-font": "var(--font-heading-theme)",
    "inline-title-size": "1.95em",
    "inline-title-weight": "600",
    "inline-title-line-height": "1.2",
    "inline-title-margin-bottom": "0.65em",
    "h1-size": "1.85em",
    "h2-size": "1.42em",
    "h3-size": "1.18em",
    "h4-size": "1.05em",
    "h5-size": "0.96em",
    "h6-size": "0.92em",
    "h5-color": "var(--text-muted)",
    "h6-color": "var(--text-muted)",
    "h1-weight": "600",
    "h2-weight": "600",
    "h3-weight": "600",
    "h4-weight": "600",
    "h5-weight": "600",
    "h6-weight": "500",
    "h1-line-height": "1.24",
    "h2-line-height": "1.3",
    "h3-line-height": "1.35",
    "h4-line-height": "1.4",
  };
  for (const [name, value] of Object.entries(headingVariables)) {
    assert.equal(shared.get(name), value, `--${name}`);
  }

  for (let level = 1; level <= 6; level += 1) {
    assert.match(css, new RegExp(`\\.markdown-preview-view h${level},\\s*\\.cm-s-obsidian \\.cm-header-${level}\\s*\\{[\\s\\S]*?font-family:\\s*var\\(--h${level}-font\\);[\\s\\S]*?font-size:\\s*var\\(--h${level}-size\\);[\\s\\S]*?font-weight:\\s*var\\(--h${level}-weight\\);[\\s\\S]*?line-height:\\s*var\\(--h${level}-line-height\\);`, "s"));
  }
  assert.match(css, /\.markdown-preview-view h5,\s*\.cm-s-obsidian \.cm-header-5\s*\{[\s\S]*?color:\s*var\(--h5-color\);/s);
  assert.match(css, /\.markdown-preview-view h6,\s*\.cm-s-obsidian \.cm-header-6\s*\{[\s\S]*?color:\s*var\(--h6-color\);/s);
  assert.doesNotMatch(css, /\.cm-s-obsidian \.cm-header\s*\{\s*color:\s*var\(--text-normal\);/s);
  assert.match(css, /\.markdown-preview-view h1\s*\{\s*border-left:\s*3px solid var\(--text-accent\);\s*border-radius:\s*1px;\s*padding-left:\s*0\.55em;/s);
  assert.match(css, /\.workspace-split\.mod-left-split \.tree-item-self\.is-active,[\s\S]*?border-radius:\s*0 var\(--radius-m\) var\(--radius-m\) 0;/s);
  assert.match(css, /clamp\(1\.5em, 5cqi, 1\.85em\)/);
  assert.match(css, /\.markdown-preview-view\s*\{\s*padding:\s*clamp\(24px, 4\.5%, 48px\) clamp\(20px, 5%, 56px\) 80px;/s);
});

test("two-plane surface hierarchy drives workspace chrome", () => {
  const expectedChrome = [
    "background-primary",
    "background-primary-alt",
    "background-secondary",
    "background-secondary-alt",
    "kami-surface-elevated",
    "background-modifier-border",
    "background-modifier-border-hover",
    "background-modifier-border-focus",
    "background-modifier-form-field",
    "background-modifier-cover",
    "background-modifier-hover",
    "background-modifier-active-hover",
    "text-normal",
    "text-muted",
    "text-faint",
    "text-olive",
    "text-accent",
    "text-accent-hover",
    "text-on-accent",
    "interactive-accent",
    "interactive-accent-hover",
    "tag-color",
    "tag-color-hover",
    "tag-background",
    "tag-background-hover",
    "divider-color",
    "titlebar-background",
    "titlebar-background-focused",
    "tab-container-background",
    "tab-background-active",
    "tab-text-color",
    "tab-text-color-focused",
    "nav-item-color",
    "nav-item-background-active",
    "nav-item-background-selected",
    "status-bar-background",
    "status-bar-text-color",
    "modal-background",
    "code-background",
    "inline-code-background",
    "inline-code-normal",
    "whisper-shadow",
  ];
  for (const name of expectedChrome) {
    assert.ok(light.has(name), `light theme must define --${name}`);
    assert.ok(dark.has(name), `dark theme must define --${name}`);
  }

  assert.equal(light.get("background-primary"), "#F6F4EC");
  assert.equal(light.get("background-secondary"), "#ECE9DF");
  assert.equal(light.get("kami-surface-elevated"), "#FAF9F4");
  assert.equal(dark.get("background-primary"), "#1B1A18");
  assert.equal(dark.get("background-secondary"), "#141311");
  assert.equal(dark.get("kami-surface-elevated"), "#242320");

  for (const name of [
    "titlebar-background",
    "titlebar-background-focused",
    "tab-container-background",
    "ribbon-background",
    "ribbon-background-collapsed",
    "status-bar-background",
  ]) {
    assert.equal(light.get(name), "var(--background-secondary)", `light --${name}`);
    assert.equal(dark.get(name), "var(--background-secondary)", `dark --${name}`);
  }

  assert.match(css, /\.workspace-sidedock-vault-profile\s*\{\s*background-color:\s*var\(--background-secondary\);\s*border-top:\s*var\(--divider-width\) solid var\(--divider-color\);/s);
  assert.match(css, /\.workspace-split\.mod-left-split,[\s\S]*?background-color:\s*var\(--background-secondary\);/s);
  assert.match(css, /\.tree-item-self\.is-active,[\s\S]*?background-color:\s*var\(--nav-item-background-active\);[\s\S]*?box-shadow:\s*inset 2px 0 0 var\(--text-accent\);[\s\S]*?border-radius:\s*var\(--radius-m\);/s);
  assert.match(css, /\.workspace-split\.mod-root \.workspace-tab-header\.is-active\s*\{\s*background-color:\s*var\(--tab-background-active\);\s*color:\s*var\(--tab-text-color-focused-active-current\);\s*box-shadow:\s*inset 0 -2px 0 var\(--text-accent\);/s);
  assert.match(css, /\.workspace-tab-header:not\(\.is-active\) \.workspace-tab-header-inner-close-button\s*\{\s*opacity:\s*0;/s);
  assert.match(css, /\.workspace-tab-header:not\(\.is-active\):hover \.workspace-tab-header-inner-close-button,\s*\.workspace-tab-header:not\(\.is-active\):focus-within \.workspace-tab-header-inner-close-button\s*\{\s*opacity:\s*1;/s);
});

test("dark accent meets WCAG AA on document and elevated surfaces", () => {
  const channel = (value) => {
    const normalized = value / 255;
    return normalized <= 0.03928
      ? normalized / 12.92
      : ((normalized + 0.055) / 1.055) ** 2.4;
  };
  const luminance = (hex) => {
    const value = hex.replace("#", "");
    const [red, green, blue] = [0, 2, 4].map((offset) =>
      Number.parseInt(value.slice(offset, offset + 2), 16),
    );
    return 0.2126 * channel(red) + 0.7152 * channel(green) + 0.0722 * channel(blue);
  };
  const contrast = (foreground, background) =>
    (luminance(foreground) + 0.05) / (luminance(background) + 0.05);

  assert.ok(contrast(dark.get("text-accent"), dark.get("background-primary")) >= 4.5);
  assert.ok(contrast(dark.get("text-accent"), dark.get("kami-surface-elevated")) >= 4.5);
});

test("native UI components use semantic tokens without local hacks", () => {
  for (const [name, value] of Object.entries({
    "checkbox-color": "var(--interactive-accent)",
    "checkbox-color-hover": "var(--interactive-accent-hover)",
    "checkbox-marker-color": "var(--text-on-accent)",
    "checkbox-border-color": "var(--background-modifier-border-focus)",
    "checkbox-border-color-hover": "var(--interactive-accent)",
    "checkbox-radius": "4px",
    "checklist-done-color": "var(--text-muted)",
  })) {
    assert.equal(shared.get(name), value, `--${name}`);
  }
  assert.doesNotMatch(css, /input\[type="checkbox"\]:checked::after/);
  assert.doesNotMatch(css, /input\[type="checkbox"\]\s*\{[^}]*appearance:\s*none/s);

  assert.match(css, /a\.tag,\s*\.cm-hashtag\s*\{\s*color:\s*var\(--tag-color\);\s*background-color:\s*var\(--tag-background\);\s*padding:\s*0\.08em 0\.45em;\s*font-size:\s*0\.88em;[\s\S]*?border-radius:\s*var\(--radius-s\);/s);
  assert.match(css, /a\.tag:hover,\s*\.cm-hashtag:hover\s*\{\s*color:\s*var\(--tag-color-hover\);\s*background-color:\s*var\(--tag-background-hover\);/s);
  assert.match(css, /\.cm-hashtag\.cm-hashtag-begin\s*\{\s*padding-right:\s*0;\s*border-top-right-radius:\s*0;\s*border-bottom-right-radius:\s*0;/s);
  assert.match(css, /\.cm-hashtag\.cm-hashtag-end\s*\{\s*padding-left:\s*0;\s*border-top-left-radius:\s*0;\s*border-bottom-left-radius:\s*0;/s);
  assert.doesNotMatch(css, /#e4ecf5/i);

  assert.match(css, /\.metadata-container\s*\{\s*background-color:\s*transparent;\s*border-block:\s*1px solid var\(--divider-color\);\s*padding:\s*8px 0 6px;\s*margin-bottom:\s*1\.5em;\s*border-radius:\s*0;/s);
  assert.match(css, /\.metadata-properties-heading\s*\{\s*font-size:\s*var\(--font-smallest\);\s*letter-spacing:\s*0\.05em;\s*text-transform:\s*uppercase;\s*color:\s*var\(--text-faint\);/s);
  assert.match(css, /\.metadata-container :is\(input\[type="text"\], \.metadata-property-key-input, \.metadata-property-value input, \.metadata-input-longtext, \.multi-select-container\)\s*\{\s*background-color:\s*transparent;\s*border-color:\s*transparent;\s*box-shadow:\s*none;/s);
  assert.match(css, /\.metadata-add-button\s*\{\s*color:\s*var\(--text-faint\);\s*background-color:\s*transparent;\s*box-shadow:\s*none;/s);
  assert.match(css, /\.metadata-add-button:hover\s*\{\s*color:\s*var\(--text-normal\);/s);

  assert.match(css, /\.callout\s*\{\s*background-color:\s*var\(--kami-surface-elevated\);[\s\S]*?border-radius:\s*6px;/s);
  assert.match(css, /\.markdown-embed,\s*\.file-embed\s*\{[\s\S]*?background-color:\s*var\(--kami-surface-elevated\);[\s\S]*?border-radius:\s*6px;/s);
  assert.match(css, /blockquote,\s*\.HyperMD-quote\s*\{\s*border-left:\s*2\.5px solid var\(--text-accent\);/s);
  assert.match(css, /:is\(\.markdown-preview-view, \.markdown-source-view\.mod-cm6 \.cm-table-widget\) tbody tr:hover\s*\{\s*background-color:\s*var\(--background-modifier-hover\);/s);
  const buttonExclusions = ":not\\(\\.clickable-icon\\):not\\(\\.copy-code-button\\):not\\(\\.view-action\\):not\\(\\.workspace-tab-header-inner-close-button\\):not\\(\\.search-input-clear-button\\):not\\(\\.modal-close-button\\):not\\(\\.metadata-add-button\\)";
  assert.match(css, new RegExp(`button:where\\(${buttonExclusions}\\)\\s*\\{`, "s"));
  assert.match(css, new RegExp(`button\\.mod-cta:where\\(${buttonExclusions}\\),\\s*button\\.mod-primary:where\\(${buttonExclusions}\\)\\s*\\{`, "s"));
  assert.match(css, new RegExp(`button:where\\(${buttonExclusions}\\),`, "s"));
  assert.match(css, /\.vertical-tab-header\s*\{\s*background-color:\s*var\(--background-secondary\);/s);
  assert.match(css, /\.toggle-thumb\s*\{[\s\S]*?background-color:\s*var\(--kami-surface-elevated\);/s);
});

test("gallery and legacy Obsidian lint constraints hold", () => {
  assert.ok(!css.includes("!important"));
  assert.ok(!css.includes(":has("));
  assert.ok(!css.includes("scrollbar-width"));
  assert.ok(!css.includes("scrollbar-color"));
  assert.match(css, /::-webkit-scrollbar\s*\{/);
});

test("Live Preview matches Reading View for document details", () => {
  assert.match(rule(`${tableRoot} table`), /border-collapse:\s*collapse/);
  assert.match(rule(`${tableRoot} table`), /border:\s*0/);
  assert.match(rule(`${tableRoot} table`), /background-color:\s*transparent/);
  assert.match(rule(`${tableRoot} thead`), /border:\s*0/);
  assert.match(rule(`${tableRoot} th`), /border-bottom:\s*1pt solid var\(--background-modifier-border-hover\)/);
  assert.match(rule(`${tableRoot} th`), /background-color:\s*transparent/);
  assert.match(rule(`${tableRoot} td`), /border-bottom:\s*0\.5px solid var\(--background-modifier-border\)/);
  assert.match(rule(`${tableRoot} tbody tr:hover`), /background-color:\s*var\(--background-modifier-hover\)/);
  assert.match(
    rule(".cm-table-widget .table-cell-wrapper:focus-within"),
    /background-color:\s*var\(--background-modifier-active-hover\);\s*border-radius:\s*var\(--radius-s\)/,
  );

  assert.match(
    rule(".popover.hover-popover .markdown-preview-view"),
    /padding:\s*16px 20px 20px;\s*font-size:\s*0\.92em;\s*line-height:\s*1\.6/,
  );
  assert.match(
    rule(".popover.hover-popover .markdown-embed"),
    /border:\s*0;\s*margin:\s*0;\s*padding:\s*0;\s*background-color:\s*transparent/,
  );
  assert.match(
    rule(".mermaid .node rect"),
    /fill:\s*var\(--kami-surface-elevated\);\s*stroke:\s*var\(--background-modifier-border-hover\)/,
  );
  assert.match(rule(".mermaid .flowchart-link"), /stroke:\s*var\(--text-faint\)/);
  assert.match(rule(".mermaid text"), /color:\s*var\(--text-normal\);\s*fill:\s*var\(--text-normal\)/);
  assert.match(rule(".mermaid .labelBkg"), /fill:\s*var\(--background-primary\)/);

  assert.match(
    rule(`${documentRoot} img:not(.emoji):not(.cm-widgetBuffer)`),
    /border-radius:\s*var\(--radius-m\);\s*border:\s*1px solid var\(--background-modifier-border\)/,
  );
  assert.match(
    rule(`body.theme-dark ${documentRoot} img:not(.emoji):not(.cm-widgetBuffer)`),
    /filter:\s*brightness\(0\.88\) contrast\(1\.04\);\s*transition:\s*filter 160ms ease/,
  );
  assert.match(
    rule(`body.theme-dark ${documentRoot} img:not(.emoji):not(.cm-widgetBuffer):hover`),
    /filter:\s*brightness\(1\) contrast\(1\)/,
  );
  assert.match(css, /body\.theme-dark :is\(\.markdown-preview-view, \.markdown-source-view\.mod-cm6\) img,/);
  assert.match(rule("figcaption"), /font-family:\s*var\(--font-interface-theme\);\s*font-size:\s*var\(--font-smaller\)/);

  assert.equal(light.get("indentation-guide-color"), "#E3DFD3");
  assert.equal(light.get("indentation-guide-color-active"), "#BDB6A4");
  assert.equal(dark.get("indentation-guide-color"), "#2B2925");
  assert.equal(dark.get("indentation-guide-color-active"), "#575248");
  assert.match(rule(".markdown-preview-view .footnotes"), /border-top:\s*1px solid var\(--divider-color\)/);
  assert.match(rule(".markdown-preview-view .footnotes hr"), /display:\s*none/);
  assert.match(
    rule(".markdown-preview-view .footnote-ref a"),
    /color:\s*var\(--text-accent\);\s*text-decoration:\s*none/,
  );
  assert.match(rule("kbd"), /box-shadow:\s*inset 0 -1px 0 var\(--background-modifier-border\)/);
});

test("four per-note cssclasses make scoped reading modes", () => {
  assert.match(rule(`${documentRoot}.kami-wide`), /--file-line-width:\s*1040px/);
  assert.match(
    rule(`${documentRoot}.kami-serif`),
    /--font-text:\s*var\(--font-heading-theme\);\s*--font-text-theme:\s*var\(--font-heading-theme\);\s*--line-height-normal:\s*1\.78;\s*font-family:\s*var\(--font-heading-theme\);\s*line-height:\s*1\.78/,
  );

  const paper = rule(`${documentRoot}.kami-paper`);
  assert.match(paper, /--background-primary:\s*#ffffff/);
  assert.match(paper, /--kami-surface-elevated:\s*#F6F4EC/);
  assert.match(paper, /--text-normal:\s*#282724/);
  assert.match(paper, /--text-accent:\s*#1B365D/);
  assert.match(paper, /--tag-background:\s*#E3EBF3/);
  assert.match(paper, /--tag-border-color:\s*transparent/);
  assert.match(paper, /--link-color:\s*#1B365D/);
  assert.match(paper, /--link-color-hover:\s*#2A4E82/);
  assert.match(paper, /--blockquote-color:\s*#525048/);
  assert.match(paper, /--inline-title-color:\s*#282724/);
  assert.match(paper, /--h1-color:\s*#282724/);
  assert.match(paper, /--h5-color:\s*#5C5952/);
  assert.match(paper, /--table-header-color:\s*#282724/);
  assert.match(paper, /--table-text-color:\s*#282724/);
  assert.match(paper, /--metadata-label-text-color:\s*#5C5952/);
  assert.match(paper, /--metadata-input-text-color:\s*#282724/);
  assert.match(paper, /--pill-color:\s*#282724/);
  assert.match(paper, /--pill-background:\s*#EFECE3/);
  assert.match(paper, /--pill-background-hover:\s*#E3DFD3/);
  assert.match(paper, /--pill-border-color:\s*#E0DCD0/);
  assert.match(paper, /--callout-blend-mode:\s*normal/);
  assert.match(paper, /color-scheme:\s*light/);
  assert.match(
    rule(`${documentRoot}.kami-paper .callout`),
    /background-color:\s*#F6F4EC;\s*color:\s*#282724;\s*mix-blend-mode:\s*normal/,
  );
  assert.match(
    rule(`${documentRoot}.kami-paper .markdown-embed`),
    /background-color:\s*#F6F4EC;\s*color:\s*#282724/,
  );
  assert.doesNotMatch(
    css,
    /kami-paper \.callout,\s*[\s\S]*?\.metadata-container\s*\{\s*background-color:\s*#F6F4EC/,
  );
  assert.match(
    rule(`${documentRoot}.kami-paper .multi-select-pill`),
    /background-color:\s*#EFECE3;\s*color:\s*#282724/,
  );
  assert.match(
    rule(`${documentRoot}.kami-paper .metadata-container :is(input, .metadata-property-value, .metadata-property-key-input)`),
    /color:\s*#282724/,
  );
  assert.match(
    rule(`${documentRoot}.kami-paper tbody tr:nth-child(even)`),
    /background-color:\s*#F6F4EC/,
  );
  assert.match(
    rule(`body.theme-dark ${documentRoot}.kami-paper img:not(.emoji):not(.cm-widgetBuffer)`),
    /filter:\s*none/,
  );
  assert.match(
    rule(`body.theme-dark ${documentRoot}.kami-paper img:not(.emoji):not(.cm-widgetBuffer):hover`),
    /filter:\s*none/,
  );

  assert.match(rule(".markdown-preview-view.kami-cards"), /--file-line-width:\s*1040px/);
  assert.match(
    rule(".markdown-preview-view.kami-cards :is(.markdown-preview-sizer, .markdown-preview-section) > .el-table table tbody"),
    /display:\s*grid;\s*grid-template-columns:\s*repeat\(auto-fill, minmax\(220px, 1fr\)\);\s*gap:\s*14px/,
  );
  assert.match(
    rule(".markdown-preview-view.kami-cards :is(.markdown-preview-sizer, .markdown-preview-section) > .el-table table tbody tr"),
    /display:\s*flex;\s*flex-direction:\s*column;\s*gap:\s*4px;\s*padding:\s*14px 16px/,
  );
  assert.match(
    rule(".markdown-preview-view.kami-cards :is(.markdown-preview-sizer, .markdown-preview-section) > .el-table table tbody td"),
    /display:\s*block;\s*padding:\s*0;\s*border:\s*0;\s*font-size:\s*var\(--font-smaller\);\s*color:\s*var\(--text-muted\)/,
  );
  assert.match(css, /\.markdown-preview-view\.kami-cards tbody tr,/);
});

test("mobile and tablet adapt shell, touch targets, and margins", () => {
  assert.match(rule("body.is-mobile"), /--input-height:\s*38px;\s*--header-height:\s*44px/);
  assert.match(
    rule("body.is-mobile .mobile-navbar"),
    /background-color:\s*var\(--background-secondary\);\s*border-color:\s*var\(--divider-color\)/,
  );
  assert.match(
    rule("body.is-mobile .workspace-drawer .workspace-leaf-content"),
    /background-color:\s*var\(--background-secondary\)/,
  );
  assert.match(
    rule("body.is-mobile .view-header"),
    /background-color:\s*var\(--background-primary\);\s*border-bottom:\s*var\(--divider-width\) solid var\(--divider-color\)/,
  );
  assert.match(rule("body.is-mobile .clickable-icon"), /min-width:\s*40px;\s*min-height:\s*40px/);
  assert.match(rule("body.is-mobile .callout"), /padding:\s*0\.7em 0\.9em/);
  assert.match(
    rule("body.is-mobile .markdown-preview-view pre"),
    /padding:\s*0\.75em 0\.9em;\s*font-size:\s*0\.85em/,
  );
  assert.match(rule("body.is-mobile .modal-container .modal"), /background-color:\s*var\(--kami-surface-elevated\)/);

  assert.match(rule("body.is-phone"), /--file-margins:\s*18px 20px/);
  assert.match(
    rule("body.is-phone .markdown-preview-view"),
    /padding:\s*18px 20px 72px/,
  );
  assert.match(
    rule("body.is-phone .markdown-preview-view.kami-cards :is(.markdown-preview-sizer, .markdown-preview-section) > .el-table table tbody"),
    /grid-template-columns:\s*1fr/,
  );
  assert.match(
    rule("body.is-phone .markdown-preview-view.kami-cards table.dataview tbody"),
    /grid-template-columns:\s*1fr/,
  );
  assert.match(rule("body.is-tablet"), /--file-margins:\s*28px 36px/);
  assert.match(rule("body.is-tablet .markdown-preview-view"), /padding:\s*28px 36px 80px/);
});

test("print export forces white paper with warm document surfaces", () => {
  assert.ok(printStart >= 0 && printEnd > printStart, "theme.css must define a print stylesheet");
  assert.match(print, /@page\s*\{\s*background:\s*#ffffff;/s);
  assert.match(print, /--background-primary:\s*#ffffff;/s);
  assert.match(print, /--text-normal:\s*#282724;/s);
  assert.match(print, /--text-accent:\s*#1B365D;/s);
  assert.match(print, /\.callout,[\s\S]*?background-color:\s*#F6F4EC;/s);
  assert.match(print, /tbody tr:nth-child\(even\)[\s\S]*?background-color:\s*#F6F4EC;/s);
  assert.match(print, /\.metadata-container,[\s\S]*?background-color:\s*transparent;/s);
  assert.match(print, /print-color-adjust:\s*exact;/);
  assert.doesNotMatch(print, /@page\s*\{[^}]*(?:size|margin)\s*:/s);
});

test("retains historical PDF evidence outside the current screenshot gallery", () => {
  const preview = readFileSync(
    new URL("../screenshots/pdf-export-white.png", import.meta.url),
  );
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  const pngSignature = [137, 80, 78, 71, 13, 10, 26, 10];

  assert.deepEqual([...preview.subarray(0, 8)], pngSignature);
  assert.equal(preview.readUInt32BE(16), 1440);
  assert.ok(preview.readUInt32BE(20) > 2000, "evidence must retain both rendered PDF pages");
  assert.doesNotMatch(readme, /screenshots\/pdf-export-white\.png/);
  for (const name of ["light-reading", "dark-reading", "light-editing", "callouts-and-table"]) {
    assert.ok(readme.includes(`output/playwright/showcase-0.4.0/${name}.png`));
  }
});
