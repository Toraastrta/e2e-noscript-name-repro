# e2e noscript name repro

[e2e](https://github.com/e2e-inc/e2e)'s web engine reads the content of a `<noscript>` element into accessible names and label text. With scripts on, that content is raw markup the browser never shows, and Chrome and Playwright leave it out.

[`site/index.html`](site/index.html) holds a lazy-loaded image with its `<noscript>` fallback (the markup lazy-load plugins write), a label, and a button, each with a `<noscript>` inside.

```sh
npm install
npx e2e run
```

All three tests fail on `e2e@0.25.0` with `@e2e-dev/web@0.17.0`:

```text
 FAIL  |web| tests/noscript.e2e.ts > a link found by its name has that name
ASSERTION_FAILED: expect.toHaveAccessibleName failed
locator: getByRole("link", name: "Running shoe")
expected: accessible name "Running shoe"
observed: name "<img src=\"shoe.jpg\" alt=\"Running shoe\">Running shoe" (match count 1)
 FAIL  |web| tests/noscript.e2e.ts > a button found by its name has that name
ASSERTION_FAILED: expect.toHaveAccessibleName failed
locator: getByRole("button", name: "Buy")
expected: accessible name "Buy"
observed: name "Enable JavaScriptBuy" (match count 1)
 FAIL  |web| tests/noscript.e2e.ts > getByLabel finds the input by its visible label
ASSERTION_FAILED: expect.toHaveCount failed
locator: getByLabel("Search")
expected: count 1
observed: count 0 (match count 0)
```

The same page in Chrome 159's accessibility tree (CDP `Accessibility.getFullAXTree`) and in Playwright 1.65.1:

| Element | Chrome | Playwright | e2e |
| --- | --- | --- | --- |
| link | `Running shoe` | `getByRole('link', { name: 'Running shoe', exact: true })` finds it | `<img src="shoe.jpg" alt="Running shoe">Running shoe` |
| button | `Buy` | `getByRole('button', { name: 'Buy', exact: true })` finds it | `Enable JavaScriptBuy` |
| textbox | `Search` | `getByLabel('Search', { exact: true })` finds it | `Search (needs JavaScript)` |
