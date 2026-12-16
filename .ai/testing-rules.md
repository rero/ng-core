<!--
SPDX-FileCopyrightText: Fondation RERO+
SPDX-License-Identifier: AGPL-3.0-or-later
-->

# Testing Rules

Testing framework: Vitest

## Allowed testing APIs

Use the Vitest testing API:

- describe()
- it()
- expect()
- beforeEach()
- afterEach()

Spies and mocks:

- vi.fn()
- vi.spyOn()

## Do not use

The following tools must not be introduced:

- Karma
- Jasmine

## Angular testing

Prefer tests that do not require Angular.

Priority order:

1. Pure function tests
2. Service tests without TestBed
3. Angular integration tests using TestBed

Use TestBed only when Angular features are required:

- dependency injection
- component rendering
- directives/pipes

## Component tests

When testing components:

- import standalone components directly
- avoid large testing modules
- mock dependencies with simple objects when possible

Example pattern:

```ts
describe('MyComponent', () => {
  it('should compute value', () => {
    const result = computeSomething(2);
    expect(result).toBe(4);
  });
});
```

## Test environment

- The tests run in a real Chromium (Vitest browser mode with Playwright,
  `browsers: ["chromium"]` in `angular.json`), not in jsdom.
- `ng test @rero/ng-core` also runs the specs of the secondary entry points
  (`editor/`, `barcode-scanner/`, `katex/`). Their imports of the main entry
  (`@rero/ng-core`) resolve to the sources through the `paths` of
  `projects/rero/ng-core/tsconfig.spec.json`.
- Failed tests leave screenshots in `__screenshots__/` folders and in the root
  `.vitest/` folder: local artifacts, never committed.

## Test performance

Tests must:

- run with Vitest
- support watch mode
- remain fast and isolated

## Zoneless testing

The application runs without Zone.js.

Do not use:

- fakeAsync
- tick
- flush

Prefer:

- async/await
- Promise-based testing

## Vitest gotchas

- Spy types: prefer a narrow partial test type or an explicit local mock
  interface over `MockedObject<T>` for partial mocks
- `.compileComponents()` is unnecessary — no-op since Angular 14+

## setTimeout in tests

`setTimeout(() => { expect(...) }, N)` **without await** leaks into subsequent tests.

Always use:

```ts
await new Promise(resolve => setTimeout(resolve, N));
expect(...);
```

## Router navigation in tests

`router.navigate()` returns a Promise — always `await` it for title/state to update.
`await Promise.resolve()` is NOT sufficient.

## @ngx-formly/core/testing

- `createFieldComponent()` returns `{ query, queryAll, fixture, ... }`
- `query(selector)` → single `DebugElement` (null if not found)
- `queryAll(selector)` → `DebugElement[]` — use for `toHaveLength(N)` assertions

## Transloco in tests

Register Transloco with `provideCoreTranslateTesting(translations?, lang?)`
(from `@rero/ng-core`, or the relative path inside the main entry): its
translations are synchronous and loaded beforehand, without HTTP request.

```ts
TestBed.configureTestingModule({
  imports: [MyStandaloneComponent],
  providers: [provideCoreTranslateTesting({ fr: { Search: 'Rechercher' } })],
});
TestBed.inject(TranslocoService).setActiveLang('fr');
```

A missing key renders as itself. Give the translations through the helper
rather than `TranslocoService.setTranslation()`: a language missing from the
available languages of Transloco can be resolved as a scope (`fr.Key`).

`provideCore()` loads the default language at startup: a spec using it with
`HttpTestingController` answers these requests.
