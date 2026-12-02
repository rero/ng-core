# Changelog

## [22.0.1](https://github.com/rero/ng-core/compare/v22.0.0...v22.0.1) (2026-12-02)

### Bug Fixes

* **editor:** keep empty fields empty when editing ([9fd6cc9](https://github.com/rero/ng-core/commit/9fd6cc9240ac0eb02bfa149d5d11dfb29894f4e9))
* **search:** keep autocomplete visible on mobile ([576a3af](https://github.com/rero/ng-core/commit/576a3afcb2f2c124f91e0aeac636f6c374ae7046))

## [22.0.0](https://github.com/rero/ng-core/compare/v21.4.1...v22.0.0) (2026-11-17)

### ⚠ BREAKING CHANGES

* upgrade to Angular 22 ([6f534d0](https://github.com/rero/ng-core/commit/6f534d0223d0263aada2a1d4a74930708dc6fd22)): Angular, Angular CDK and NgRx Signals 22, ngx-translate 18, Formly 11, ngx-spinner 22 and KaTeX 0.19 are required.
* Optimus UI 2 replaces PrimeNG: register `provideOptimus(optimusUIConfig)` instead of `providePrimeNG()`, and declare the locale translations under the `optimusUI` key instead of `primeng`.
* the library is split into secondary entry points: the record editor and the Formly field types, wrappers and extensions move to `@rero/ng-core/editor`, the barcode scanner to `@rero/ng-core/barcode-scanner` and `KatexDirective` to `@rero/ng-core/katex`. `@ngx-formly/core`, `barcode-detector`, `zxing-wasm` and `katex` become optional peer dependencies.
* `provideCore()` no longer provides Formly: applications displaying forms register `provideCoreFormly()` from `@rero/ng-core/editor`, and enable the barcode scanner with `provideCore(withBarcodeScanner())`.
* `@angular/animations` and crypto-js are dropped, with `CryptoJsService` and the `secretPassphrase` configuration field.

### Bug Fixes

* **core:** bypass the HTTP cache with no-store ([c37750d](https://github.com/rero/ng-core/commit/c37750d276f9d4c1f5fbfcab9ee1943755bc6c5d)), references [rero/rero-ils#4247](https://github.com/rero/rero-ils/issues/4247)
* **search:** keep the page given in the url ([65bb398](https://github.com/rero/ng-core/commit/65bb3984cfa302a7e85d84ab1b42dadf041d33dd)), closes [rero/rero-ils#4313](https://github.com/rero/rero-ils/issues/4313)

## [21.4.1](https://github.com/rero/ng-core/compare/v21.4.0...v21.4.1) (2026-10-26)

### Bug Fixes

* **editor:** focus inputs in added fields ([e48e4f4](https://github.com/rero/ng-core/commit/e48e4f4881ee6a5a321c399a483e15868acc0182)), closes [rero/rero-ils#4209](https://github.com/rero/rero-ils/issues/4209)
* **search:** display the search errors ([8449144](https://github.com/rero/ng-core/commit/844914487025582162b3c9fea154d28eac4ee937))
* **search:** keep searching after a request error ([85658b2](https://github.com/rero/ng-core/commit/85658b25fb5fba0478dba35cfd023c7968d8501b))
* support server-side rendering ([81ededa](https://github.com/rero/ng-core/commit/81ededaae30d875a91aceb71c34e3064c0a58e0d))

## [21.4.0](https://github.com/rero/ng-core/compare/v21.3.0...v21.4.0) (2026-10-13)

### Features

* **core:** add barcode scanner ([f4cb2ed](https://github.com/rero/ng-core/commit/f4cb2edfedfabc0829b38fbdcd81f23ec4d948c8))
* **core:** add no-cache HTTP interceptor ([8d9e42f](https://github.com/rero/ng-core/commit/8d9e42ffb08de5ad17a9f04c0b26f205ba8e8b4c))
* **translate:** cache versioned translation files ([b338020](https://github.com/rero/ng-core/commit/b3380209a2c624e12fe1cdbe19b30a964e9dccf0))

### Bug Fixes

* **core:** load the scanner wasm from assets URL ([f813ca9](https://github.com/rero/ng-core/commit/f813ca9205fe41570acbd6ec4b3d78009c9c2bd8))
* **editor:** expand single-line fields ([c54c506](https://github.com/rero/ng-core/commit/c54c506f465e2a4ae17b886a08742376a81ce68a))

## [21.3.0](https://github.com/rero/ng-core/compare/v21.2.0...v21.3.0) (2026-08-21)

### Features

* **formly:** add useGrouping option to number input ([7b3b70d](https://github.com/rero/ng-core/commit/7b3b70da373d3dbec52c485749e9dd393fd041be))
* **formly:** export overlay touch-scroll iOS fix ([81138bf](https://github.com/rero/ng-core/commit/81138bf73dd5284d19028bcc885fc8c8524803f6))
* **formly:** step validator for input number ([7b3b9a1](https://github.com/rero/ng-core/commit/7b3b9a102d71d64c83a3de2e0fc52255d270bfa2))
* **search:** responsive layout for filters and results ([b82bcdf](https://github.com/rero/ng-core/commit/b82bcdfd4f65e2d2f4e65dc32b7ff8840c6e45f2))

### Bug Fixes

* **search:** apply the configured default sort ([406bb39](https://github.com/rero/ng-core/commit/406bb39239a998c0fc5d2e5cec45a65575128d2a))
* **search:** restore support for non-object total ([8ff7793](https://github.com/rero/ng-core/commit/8ff77934a9a08af58e34ae670daf22785950bda6))

## [21.2.0](https://github.com/rero/ng-core/compare/v21.1.1...v21.2.0) (2026-08-05)

### Features

* migrate to Font Awesome Free v7 ([621e9bd](https://github.com/rero/ng-core/commit/621e9bd3ddaa6c784683a353d1f3087070318402))

### Bug Fixes

* **aggregations:** clear buckets and reset loaded state on collapse ([0a5fe78](https://github.com/rero/ng-core/commit/0a5fe784ff8b20a26289cd4d73d1a1d93cb1bec6))
* **formly:** fix select overlay scroll-dismiss and touch scroll on iOS ([63212e3](https://github.com/rero/ng-core/commit/63212e34bf89f46e2b0ed925577b617ea6ad892e))
* **search:** apply persistent filter default from url ([88fb554](https://github.com/rero/ng-core/commit/88fb5542dafae46aae731d1f7335f593e06e8b34))
* **utils:** harden removeChars default char set ([02e2e72](https://github.com/rero/ng-core/commit/02e2e7216a52a80b3e22b90959d03ebfaeac540f))

## [21.1.1](https://github.com/rero/ng-core/compare/v21.1.0...v21.1.1) (2026-07-14)

### Bug Fixes

* **editor:** autofocus template select after async load ([e0c732b](https://github.com/rero/ng-core/commit/e0c732b822e316c40b474a258d4cd4152f26d284))
* **label:** translate label signal in zoneless mode ([627e1c2](https://github.com/rero/ng-core/commit/627e1c24cb05eaa4658968ea066eee8698158324))
* **record-ui:** use Subject in deleteRecord ([ece9b08](https://github.com/rero/ng-core/commit/ece9b0837c316c46683dcb6d67cc387b9e1dfd75))
* template selector autofocus also auto-opens ([ba1b505](https://github.com/rero/ng-core/commit/ba1b505269781b1afa751619fb32d493ffa76e66))

## [21.1.0](https://github.com/rero/ng-core/compare/v21.0.1...v21.1.0) (2026-06-22)

### ⚠ BREAKING CHANGES

* **search:** `SearchField`, `RecordType.searchFields` and the store
`searchFields` state/methods are removed. Configure full-text search as a
`searchFilter` (e.g. `{ filter: 'fulltext', value: 'true' }`) instead.

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>
Co-Authored-By: Johnny Mariéthoz <johnny.mariethoz@rero.ch>
Co-Authored-by: Pascal Repond <pascal.repond@rero.ch>

### Features

* **editor:** prevent double-save and handle version conflicts ([79e8f57](https://github.com/rero/ng-core/commit/79e8f57bce4686b0a8cd36133caac45826c6c3dd))
* **editor:** template autofocus on dropdown menu ([1534b0d](https://github.com/rero/ng-core/commit/1534b0d00ba63c26f875808ceebfc5cf7230f60a))

### Code Refactoring

* **search:** remove searchFields field-scoping mechanism ([be4d13e](https://github.com/rero/ng-core/commit/be4d13ec7f62a5f5cc282d5b4955d8a4c9fe1007))

## [v21.0.1](https://github.com/rero/ng-core/tree/v21.0.1) (2026-06-03)

[Full Changelog](https://github.com/rero/ng-core/compare/v21.0.0...v21.0.1)

**Fixes:**

- fix(translate): migrate primelocale to JS imports and fix JSON import attributes [#811](https://github.com/rero/ng-core/pull/811) (by @jma & @Garfield-fr)

## [v21.0.0](https://github.com/rero/ng-core/tree/v21.0.0) (2026-06-02)

[Full Changelog](https://github.com/rero/ng-core/compare/v19.3.1...v21.0.0)

**Breaking change:**

- chore: migrate to Angular 21 with NgRx Signal Store and zoneless change detection [#781](https://github.com/rero/ng-core/pull/781) (by @jma & @Garfield-fr)

## [v19.3.1](https://github.com/rero/ng-core/tree/v19.3.1) (2026-02-26)

[Full Changelog](https://github.com/rero/ng-core/compare/v19.3.0...v19.3.1)

**Other changes:**

- ci: remove unused github workflow for stale issues [#784](https://github.com/rero/ng-core/pull/784) (by @PascalRepond)
- build: add workflow to publish releases to npm [#783](https://github.com/rero/ng-core/pull/783) (by @PascalRepond)
- chore: update dependencies [#773](https://github.com/rero/ng-core/pull/773) (by @PascalRepond)
- chore: update dependencies [#766](https://github.com/rero/ng-core/pull/766) (by @PascalRepond)
- chore(actions): auto-assign PR author [#762](https://github.com/rero/ng-core/pull/762) (by @PascalRepond)
- chore: update dependencies [#760](https://github.com/rero/ng-core/pull/760) (by @PascalRepond)

## [v19.3.0](https://github.com/rero/ng-core/tree/v19.3.0) (2025-09-30)

[Full Changelog](https://github.com/rero/ng-core/compare/v19.2.0...v19.3.0)

**New features:**

- feat(editor): add a new `getHeaders` configuration [#751](https://github.com/rero/ng-core/pull/751) (by @jma)
- feat(editor): add a clear button on the date picker [#758](https://github.com/rero/ng-core/pull/758) (by @jma)

**Fixes:**

- fix(aggregation): add offset on the max date [#757](https://github.com/rero/ng-core/pull/757) (by @Garfield-fr)
- fix(editor): submit on enter key [#756](https://github.com/rero/ng-core/pull/756) (by @Garfield-fr)
- fix(autocomplete): remove special chars on query [#754](https://github.com/rero/ng-core/pull/754) (by @Garfield-fr)

## [v19.2.0](https://github.com/rero/ng-core/tree/v19.2.0) (2025-09-01)

[Full Changelog](https://github.com/rero/ng-core/compare/v19.1.2...v19.2.0)

**New features:**

- feat(editor): Show validation messages on the date picker. [#747](https://github.com/rero/ng-core/pull/747) (by @jma)
- feat: latex text processing [#745](https://github.com/rero/ng-core/pull/745) (by @Garfield-fr)

**Fixes:**

- fix(pipe): fix translate language on change language [#746](https://github.com/rero/ng-core/pull/746) (by @Garfield-fr)
- fix: add missing key entry on tree-select options [#743](https://github.com/rero/ng-core/pull/743) (by @Garfield-fr)

**Other changes:**

- chore(dev): update eslint settings [#744](https://github.com/rero/ng-core/pull/744) (by @PascalRepond)

## [v19.1.2](https://github.com/rero/ng-core/tree/v19.1.2) (2025-08-05)

[Full Changelog](https://github.com/rero/ng-core/compare/v19.1.0...v19.1.2)

**Other changes:**

**New features:**

- feat(filters): change select by toggle switch [#737](https://github.com/rero/ng-core/pull/737) (by @Garfield-fr)
- feat: add page title [#739](https://github.com/rero/ng-core/pull/739) (by @Garfield-fr)

**Fixes:**

- fix(editor): update the selected node of tree select [#738](https://github.com/rero/ng-core/pull/738) (by @jma)
- fix(editor): field color error [#736](https://github.com/rero/ng-core/pull/736) (by @Garfield-fr)
- fix(editor): Tree select [#735](https://github.com/rero/ng-core/pull/735) (by @Garfield-fr)

**Other changes:**

- chore: increase the space between list items [#741](https://github.com/rero/ng-core/pull/741) (by @Garfield-fr)
- chore: update dependencies [#740](https://github.com/rero/ng-core/pull/740) (by @Garfield-fr)

## [v19.1.1](https://github.com/rero/ng-core/tree/v19.1.1) (2025-07-22)

[Full Changelog](https://github.com/rero/ng-core/compare/v19.1.0...v19.1.1)

**Fixes:**

- fix(editor): scroll [\#734](https://github.com/rero/ng-core/pull/734) (by @Garfield-fr)
- fix(editor): don't remove form field wrapper [\#732](https://github.com/rero/ng-core/pull/732) (by @Garfield-fr)
- fix(sort): remove testing data [\#730](https://github.com/rero/ng-core/pull/730) (by @PascalRepond)
- fix: menu sort translation [\#728](https://github.com/rero/ng-core/pull/728) (by @Garfield-fr)
- fix(search): allow launching a search also with numpad "Enter" [\#729](https://github.com/rero/ng-core/pull/729) (by @PascalRepond)
- fix(select): translate default placeholder [\#726](https://github.com/rero/ng-core/pull/726) (by @PascalRepond)
- fix(search): fix query when using a search field [\#707](https://github.com/rero/ng-core/pull/707) (by @jma)

## [v19.1.0](https://github.com/rero/ng-core/tree/v19.1.0) (2025-06-26)

[Full Changelog](https://github.com/rero/ng-core/compare/v19.0.1...v19.1.0)

**New features:**

- feat(datePicker): add custom format [\#720](https://github.com/rero/ng-core/pull/720) (by @Garfield-fr)
- feat(select): add disabled props [\#721](https://github.com/rero/ng-core/pull/721) (by @Garfield-fr)
- feat: display validation errors on submit [\#698](https://github.com/rero/ng-core/pull/698) (by @jma)

**Enhancements:**

- feat(editor): sort label by language on add a field [\#718](https://github.com/rero/ng-core/pull/718) (by @Garfield-fr)
- feat(editor): add long value support for selects [\#719](https://github.com/rero/ng-core/pull/719) (by @jma)
- style(select): harmonise scrollHeights for selects [\#723](https://github.com/rero/ng-core/pull/723) (by @PascalRepond)
- feat(templates): enhance load template modal [\#703](https://github.com/rero/ng-core/pull/703) (by @PascalRepond)
- chore: improved display of deletion confirmation dialog [\#712](https://github.com/rero/ng-core/pull/712) (by @Garfield-fr)

**Fix:**

- fix(circulation): set autofocus after each circulation operation [\#714](https://github.com/rero/ng-core/pull/714) (by @jma)
- fix: display tooltip on disabled export button [\#716](https://github.com/rero/ng-core/pull/716) (by @Garfield-fr)
- fix(editor): password generator button [\#722](https://github.com/rero/ng-core/pull/722) (by @Garfield-fr)
- fix(editor): enable filter when the number of options is big [\#713](https://github.com/rero/ng-core/pull/713) (by @jma)
- fix(editor): datepicker should be smaller instead of taking the whole width of the screen [\#711](https://github.com/rero/ng-core/pull/710) (by @jma)
- feat(aggregation): allow date editing on datepicker [\#710](https://github.com/rero/ng-core/pull/710) (by @Garfield-fr)
- fix(editor): "my private templates" should be displayed first also for standard librarians [\#709](https://github.com/rero/ng-core/pull/709) (by @jma)
- fix(paginator): update first position [\#705](https://github.com/rero/ng-core/pull/705) (by @Garfield-fr)
- chore(search bar): improve search button design [\#706](https://github.com/rero/ng-core/pull/706) (by @PascalRepond)
- fix(search): better layout when no results [\#704](https://github.com/rero/ng-core/pull/704) (by @PascalRepond)
- fix(search): disable auto-spacing in pubdate facet [\#702](https://github.com/rero/ng-core/pull/702) (by @PascalRepond)
- fix: fix scroll views in editor [\#701](https://github.com/rero/ng-core/pull/701) (by @jma)
- fix: translate the title editor description [\#699](https://github.com/rero/ng-core/pull/699) (by @jma)

## [v19.0.1](https://github.com/rero/ng-core/tree/v19.0.1) (2025-05-06)

[Full Changelog](https://github.com/rero/ng-core/compare/v19.0.0...v19.0.1)

**Fixes:**

- chore: fix ng-core submodules configuration [\#695](https://github.com/rero/ng-core/pull/695) (by @jma)
- chore: adjust track expression [\#694](https://github.com/rero/ng-core/pull/694) (by @Garfield-fr)

**Other changes:**

- chore: update dependencies [\#696](https://github.com/rero/ng-core/pull/696) (by @Garfield-fr)

## [v19.0.0](https://github.com/rero/ng-core/tree/v19.0.0) (2025-04-24)

[Full Changelog](https://github.com/rero/ng-core/compare/v17.3.0...v19.0.0)

**New features:**

- chore: upgrade to angular 19 and migrate to primeng [\#680](https://github.com/rero/ng-core/pull/680) (by @Garfield-fr & @jma)

**Other changes:**

- chore: replace translate extract library [\#685](https://github.com/rero/ng-core/pull/685) (by @Garfield-fr)

## [v17.3.0](https://github.com/rero/ng-core/tree/v17.3.0) (2024-10-24)

[Full Changelog](https://github.com/rero/ng-core/compare/v17.2.3...v17.3.0)

**New features:**

- search: export search components to other modules [\#643](https://github.com/rero/ng-core/pull/643) (by @jma)

## [v17.2.3](https://github.com/rero/ng-core/tree/v17.2.3) (2024-07-29)

[Full Changelog](https://github.com/rero/ng-core/compare/v17.2.2...v17.2.3)

**Fixes:**

- editor: fix can remove field when a hide expression exists [\#635](https://github.com/rero/ng-core/pull/635) (by @jma)
- editor: fix wrong validation for the datepicker component [\#634](https://github.com/rero/ng-core/pull/634) (by @jma)
- editor: add URL parameters support [\#632](https://github.com/rero/ng-core/pull/632) (by @jma)

**Other changes:**

- chore(dependencies): fix vulnerabilites [\#629](https://github.com/rero/ng-core/pull/629) (by @PascalRepond)

## [v17.2.2](https://github.com/rero/ng-core/tree/v17.2.2) (2024-07-18)

[Full Changelog](https://github.com/rero/ng-core/compare/v17.2.1...v17.2.2)

**Other changes:**

- fix: update ngx-formly [\#629](https://github.com/rero/ng-core/pull/629) (by @PascalRepond)

## [v17.2.1](https://github.com/rero/ng-core/tree/v17.2.1) (2024-06-06)

[Full Changelog](https://github.com/rero/ng-core/compare/v17.2.0...v17.2.1)

**Fixes:**

- chore: update ngx-formly to the version 6.3.2 [\#625](https://github.com/rero/ng-core/pull/625) (by @Garfield-fr)

## [v17.2.0](https://github.com/rero/ng-core/tree/v17.2.0) (2024-05-16)

[Full Changelog](https://github.com/rero/ng-core/compare/v17.1.0...v17.2.0)

**New features:**

- feat(editor): add new radio button type [\#618](https://github.com/rero/ng-core/pull/618) (by @Garfield-fr)

**Fixes:**

- fix(editor): remote typeahead clear value [\#617](https://github.com/rero/ng-core/pull/617) (by @Garfield-fr)
- export: fix the url generation [\#613](https://github.com/rero/ng-core/pull/613) (by @Garfield-fr)

## [v17.1.0](https://github.com/rero/ng-core/tree/v17.1.0) (2024-04-10)

[Full Changelog](https://github.com/rero/ng-core/compare/v17.0.0...v17.1.0)

**New features:**

- files: add invenio record resources support [\#601](https://github.com/rero/ng-core/pull/601) (by @jma)

**Fixes:**

- fix(editor): process json schema [\#608](https://github.com/rero/ng-core/pull/608) (by @Garfield-fr)
- fix(search): add default filters [\#602](https://github.com/rero/ng-core/pull/602) (by @Garfield-fr)

**Other changes:**

- chore: update dependencies [\#604](https://github.com/rero/ng-core/pull/604) (by @Garfield-fr)
- chore: editor demo with all functionalities [\#603](https://github.com/rero/ng-core/pull/603) (by @Garfield-fr)

## [v17.0.0](https://github.com/rero/ng-core/tree/v17.0.0) (2024-02-29)

[Full Changelog](https://github.com/rero/ng-core/compare/v14.8.0...v17.0.0)

**Breaking changes:**

- chore: upgrade Angular v17 and Formly v6 [\#597](https://github.com/rero/ng-core/pull/597) (by @Garfield-fr)

## [v14.8.0](https://github.com/rero/ng-core/tree/v14.8.0) (2024-01-30)

[Full Changelog](https://github.com/rero/ng-core/compare/v14.7.0...v14.8.0)

**New features:**

- feat(editor): add option on custom-select [\#580](https://github.com/rero/ng-core/pull/580) (by @Garfield-fr)

**Other changes:**

- chore: update dependencies [\#592](https://github.com/rero/ng-core/pull/592) (by @PascalRepond)

## [v14.7.0](https://github.com/rero/ng-core/tree/v14.7.0) (2024-01-11)

[Full Changelog](https://github.com/rero/ng-core/compare/v14.6.0...v14.7.0)

**New features:**

- editor: disabled save button on first click [\#580](https://github.com/rero/ng-core/pull/580) (by @Garfield-fr)
- detail view: allow the addition of buttons [\#574](https://github.com/rero/ng-core/pull/574) (by @Garfield-fr)

**Enhancements:**

- search filters: refactoring to be more generic [\#571](https://github.com/rero/ng-core/pull/571) (by @Garfield-fr)
- The select component in the editor should sort the values only in the suggestions [\#568](https://github.com/rero/ng-core/issues/568) (by @Garfield-fr)

**Fixes:**

- Form option does not work in definition. [\#547](https://github.com/rero/ng-core/issues/547) (by @Garfield-fr)
- fix: search fields translations [\#581](https://github.com/rero/ng-core/pull/581) (by @PascalRepond)
- fix: remove lowercase search field [\#575](https://github.com/rero/ng-core/pull/575) (by @PascalRepond)
- formly: fix default value expression [\#569](https://github.com/rero/ng-core/pull/569) (by @Garfield-fr)
- fix: default filter [\#567](https://github.com/rero/ng-core/pull/567) (by @Garfield-fr)

**Other changes:**

- chore: upgrade to node v16 [\#583](https://github.com/rero/ng-core/pull/583) (by @Garfield-fr)
- chore: refactoring handle error [\#577](https://github.com/rero/ng-core/pull/577) (by @Garfield-fr)
- chore: update github templates [\#566](https://github.com/rero/ng-core/pull/566) (by @PascalRepond)

## [v14.6.0](https://github.com/rero/rero-mef/tree/v14.6.0) (2023-09-06)

[Full Changelog](https://github.com/rero/rero-mef/compare/v14.5.0...v14.6.0)

**New features:**

- general: Managing multiple resources in a route [\#557](https://github.com/rero/ng-core/pull/557) (by @Garfield-fr)

## [v14.5.0](https://github.com/rero/ng-core/tree/v14.5.0) (2023-08-22)

[Full Changelog](https://github.com/rero/ng-core/compare/v14.4.0...v14.5.0)

**Changes:**

- files: add permissions [\#555](https://github.com/rero/ng-core/pull/555) (by @jma)

## [v14.4.0](https://github.com/rero/ng-core/tree/v14.4.0) (2023-07-12)

[Full Changelog](https://github.com/rero/ng-core/compare/v14.3.0...v14.4.0)

**Changes:**

- editor: fix groupable custom select [\#553](https://github.com/rero/ng-core/pull/553) (by @zannkukai)
- typeahead: allow more options for typeahead suggestion. [\#558](https://github.com/rero/ng-core/pull/558) (by @zannkukai)
- editor: confirmation message when leaving [\#554](https://github.com/rero/ng-core/pull/554) (by @Garfield-fr)
- formly: add a set default value [\#548](https://github.com/rero/ng-core/pull/548) (by @Garfield-fr)
- translate: change locale en by en-GB [\#552](https://github.com/rero/ng-core/pull/552) (by @Garfield-fr)
- search: fix number facets behavior [\#550](https://github.com/rero/ng-core/pull/550) (by @zannkukai)

## [v14.3.0](https://github.com/rero/ng-core/tree/v14.3.0) (2023-05-08)

[Full Changelog](https://github.com/rero/ng-core/compare/v14.2.1...v14.3.0)

**Other changes:**

- formly: add filter on remote typeahead [\#542](https://github.com/rero/ng-core/pull/542) (by @Garfield-fr)
- dependencies: fix security issues [\#546](https://github.com/rero/ng-core/pull/546) (by @rerowep)
- results: allow default aggregation using the search input [\#541](https://github.com/rero/ng-core/pull/541) (by @zannkukai)

## [v14.2.1](https://github.com/rero/ng-core/tree/v14.2.1) (2023-03-20)

[Full Changelog](https://github.com/rero/ng-core/compare/v14.2.0...v14.2.1)

**Changes:**

- fix translations [f3744cd](https://github.com/rero/ng-core/commit/f3744cdffba651b3c157d818911ea0f552588c18) (by @PascalRepond)

## [v14.2.0](https://github.com/rero/ng-core/tree/v14.2.0) (2023-02-28)

[Full Changelog](https://github.com/rero/ng-core/compare/v14.1.0...v14.2.0)

**Changes:**

- formly type: add password generator [\#531](https://github.com/rero/ng-core/pull/531) (by @Garfield-fr)
- formly type: add multicheckbox type [\#530](https://github.com/rero/ng-core/pull/530) (by @Garfield-fr)
- aggregation: add title to filter button [\#540](https://github.com/rero/ng-core/pull/540) (by @Garfield-fr)
- editor: management of Marshamllow errors [\#537](https://github.com/rero/ng-core/pull/537) (by @zannkukai)
- dev: add better support of `npm link` [\#536](https://github.com/rero/ng-core/pull/536) (by @jma)
- document editor: add a date time picker for ngx-formly [\#534](https://github.com/rero/ng-core/pull/534) (by @Garfield-fr)

## [v14.1.0](https://github.com/rero/ng-core/tree/v14.1.0) (2022-12-05)

[Full Changelog](https://github.com/rero/ng-core/compare/v14.0.0...v14.1.0)

**Changes:**

- search : add customizable areas into search result page [\#527](https://github.com/rero/ng-core/pull/527) (by @zannkukai)

## [v14.0.0](https://github.com/rero/ng-core/tree/v14.0.0) (2022-10-13)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.16.1...v14.0.0)

**Changes:**

- dependencies: upgrade to angular 14 [\#525](https://github.com/rero/ng-core/pull/525) (by @jma)
- search filters: hide simple filter [\#524](https://github.com/rero/ng-core/pull/524) (by @Garfield-fr)

## [v1.16.1](https://github.com/rero/ng-core/tree/v1.16.1) (2022-09-12)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.16.0...v1.16.1)

**Changes:**

- search filters: fix label translation [\#519](https://github.com/rero/ng-core/pull/519) (by @Garfield-fr)
- search filters: fix dates range format [\#521](https://github.com/rero/ng-core/pull/521) (by @Garfield-fr)
- search filters: fix translation on button [\#520](https://github.com/rero/ng-core/pull/520) (by @Garfield-fr)

## [v1.16.0](https://github.com/rero/ng-core/tree/v1.16.0) (2022-08-25)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.15.1...v1.16.0)

**Other changes:**

- ApiService: Export endpoint [\#511](https://github.com/rero/ng-core/pull/511) (by @zannkukai)
- search: keep only the children filter and add filter list [\#503](https://github.com/rero/ng-core/pull/503) (by @vgranata)
- editor: improvements [\#516](https://github.com/rero/ng-core/pull/516) (by @Garfield-fr)
- record: generalize export button [\#504](https://github.com/rero/ng-core/pull/504) (by @lauren-d)

## [v1.15.1](https://github.com/rero/ng-core/tree/v1.15.1) (2022-07-07)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.14.5...v1.15.1)

**Other changes:**

- select: fix process options [\#512](https://github.com/rero/ng-core/pull/512) (by @Garfield-fr)
- search: move to the top of the page if you change page [\#510](https://github.com/rero/ng-core/pull/510) (by @Garfield-fr)
- editor: hide empty fields in edition [\#490](https://github.com/rero/ng-core/pull/490) (by @Garfield-fr)
- facets: fix date range facet [\#498](https://github.com/rero/ng-core/pull/498) (by @zannkukai)
- editor: add email validator [\#499](https://github.com/rero/ng-core/pull/499) (by @Garfield-fr)

## [v1.14.5](https://github.com/rero/ng-core/tree/v1.14.5) (2022-02-24)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.14.4...v1.14.5)

**Closed issues:**

- oneOf with array do not load data correctly [\#449](https://github.com/rero/ng-core/issues/449)

**Merged pull requests:**

- search: load the default params once [\#481](https://github.com/rero/ng-core/pull/481) ([jma](https://github.com/jma))
- language: notify when the translations are loaded [\#480](https://github.com/rero/ng-core/pull/480) ([jma](https://github.com/jma))

## [v1.14.4](https://github.com/rero/ng-core/tree/v1.14.4) (2022-02-14)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.14.3...v1.14.4)

**Merged pull requests:**

- search: fix search parameters on load [\#468](https://github.com/rero/ng-core/pull/468) ([jma](https://github.com/jma))

## [v1.4.3](https://github.com/rero/ng-core/tree/v1.4.3) (2022-02-03)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.14.2...v1.4.3)

**Merged pull requests:**

- formly: add extension to translate multiple options label [\#472](https://github.com/rero/ng-core/pull/472) ([Garfield-fr](https://github.com/Garfield-fr))
- dependencies: update formly to version 5.10.27 [\#466](https://github.com/rero/ng-core/pull/466) ([Garfield-fr](https://github.com/Garfield-fr))

## [v1.14.2](https://github.com/rero/ng-core/tree/v1.14.2) (2021-10-27)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.14.1...v1.14.2)

**Fixed bugs:**

- validator: fix unique validator [\#460](https://github.com/rero/ng-core/pull/460) ([Garfield-fr](https://github.com/Garfield-fr))

**Merged pull requests:**

- translations: translate v1.14.2 [\#457](https://github.com/rero/ng-core/pull/457) ([iGormilhit](https://github.com/iGormilhit))
- validator: escape double quotes in value [\#455](https://github.com/rero/ng-core/pull/455) ([Garfield-fr](https://github.com/Garfield-fr))

## [v1.14.1](https://github.com/rero/ng-core/tree/v1.14.1) (2021-10-13)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.14.0...v1.14.1)

## [v1.14.0](https://github.com/rero/ng-core/tree/v1.14.0) (2021-10-12)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.13.5...v1.14.0)

**Merged pull requests:**

- search: enable sort options [\#452](https://github.com/rero/ng-core/pull/452) ([jma](https://github.com/jma))
- search: add date range facet widget [\#416](https://github.com/rero/ng-core/pull/416) ([zannkukai](https://github.com/zannkukai))

## [v1.13.5](https://github.com/rero/ng-core/tree/v1.13.5) (2021-09-09)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.13.4...v1.13.5)

**Merged pull requests:**

- search: move facets at bottom on small screen [\#418](https://github.com/rero/ng-core/pull/418) ([zannkukai](https://github.com/zannkukai))
- editor: improve error message [\#414](https://github.com/rero/ng-core/pull/414) ([zannkukai](https://github.com/zannkukai))

## [v1.13.4](https://github.com/rero/ng-core/tree/v1.13.4) (2021-09-09)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.13.3...v1.13.4)

**Merged pull requests:**

- editor: speed up the editor [\#446](https://github.com/rero/ng-core/pull/446) ([jma](https://github.com/jma))

## [v1.13.3](https://github.com/rero/ng-core/tree/v1.13.3) (2021-08-20)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.13.2...v1.13.3)

**Merged pull requests:**

- records: hide type in tabs [\#443](https://github.com/rero/ng-core/pull/443) ([sebastiendeleze](https://github.com/sebastiendeleze))
- dependencies: fix security issues [\#442](https://github.com/rero/ng-core/pull/442) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v1.13.2](https://github.com/rero/ng-core/tree/v1.13.2) (2021-08-11)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.13.1...v1.13.2)

## [v1.13.1](https://github.com/rero/ng-core/tree/v1.13.1) (2021-08-10)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.13.0...v1.13.1)

**Merged pull requests:**

- dependencies: fix security issues [\#439](https://github.com/rero/ng-core/pull/439) ([jma](https://github.com/jma))
- translations: translate v0.13.1 [\#438](https://github.com/rero/ng-core/pull/438) ([jma](https://github.com/jma))
- search input: add the disabled attribute [\#437](https://github.com/rero/ng-core/pull/437) ([Garfield-fr](https://github.com/Garfield-fr))
- typeahead: allow html content [\#436](https://github.com/rero/ng-core/pull/436) ([Garfield-fr](https://github.com/Garfield-fr))
- configuration: add action parameter on redirectUrl [\#434](https://github.com/rero/ng-core/pull/434) ([Garfield-fr](https://github.com/Garfield-fr))
- search: observable for aggregations order [\#433](https://github.com/rero/ng-core/pull/433) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v1.13.0](https://github.com/rero/ng-core/tree/v1.13.0) (2021-08-03)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.12.2...v1.13.0)

**Closed issues:**

- Add parameters to manage record sorting in getRecords [\#55](https://github.com/rero/ng-core/issues/55)
- Change display of delete button when delete is not possible [\#40](https://github.com/rero/ng-core/issues/40)

**Merged pull requests:**

- search: allow add without records [\#431](https://github.com/rero/ng-core/pull/431) ([sebastiendeleze](https://github.com/sebastiendeleze))
- translations: update catalog [\#430](https://github.com/rero/ng-core/pull/430) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v1.12.2](https://github.com/rero/ng-core/tree/v1.12.2) (2021-07-22)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.12.1...v1.12.2)

**Merged pull requests:**

- records: fix aggregation name [\#425](https://github.com/rero/ng-core/pull/425) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v1.12.1](https://github.com/rero/ng-core/tree/v1.12.1) (2021-07-20)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.12.0...v1.12.1)

**Merged pull requests:**

- translations: update catalog [\#424](https://github.com/rero/ng-core/pull/424) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v1.12.0](https://github.com/rero/ng-core/tree/v1.12.0) (2021-07-19)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.11.1...v1.12.0)

**Merged pull requests:**

- records: optimize search [\#422](https://github.com/rero/ng-core/pull/422) ([sebastiendeleze](https://github.com/sebastiendeleze))
- api: add `facets` parameter to `getRecords` [\#421](https://github.com/rero/ng-core/pull/421) ([zannkukai](https://github.com/zannkukai))
- records: fix files permissions [\#420](https://github.com/rero/ng-core/pull/420) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v1.11.1](https://github.com/rero/ng-core/tree/v1.11.1) (2021-07-09)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.11.0...v1.11.1)

**Merged pull requests:**

- search: fix double enter fire event [\#417](https://github.com/rero/ng-core/pull/417) ([zannkukai](https://github.com/zannkukai))

## [v1.11.0](https://github.com/rero/ng-core/tree/v1.11.0) (2021-07-07)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.10.0...v1.11.0)

**Merged pull requests:**

- translations: translate v0.11.0 [\#415](https://github.com/rero/ng-core/pull/415) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: improve error message [\#414](https://github.com/rero/ng-core/pull/414) ([zannkukai](https://github.com/zannkukai))
- General : fix HTML copyright [\#413](https://github.com/rero/ng-core/pull/413) ([zannkukai](https://github.com/zannkukai))
- editor: no autocomplete on `add\_field` field [\#412](https://github.com/rero/ng-core/pull/412) ([zannkukai](https://github.com/zannkukai))

## [v1.10.0](https://github.com/rero/ng-core/tree/v1.10.0) (2021-06-16)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.9.0...v1.10.0)

**Merged pull requests:**

- translations: update catalog [\#410](https://github.com/rero/ng-core/pull/410) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: fix `custom-select` widget display [\#408](https://github.com/rero/ng-core/pull/408) ([zannkukai](https://github.com/zannkukai))

## [v1.9.0](https://github.com/rero/ng-core/tree/v1.9.0) (2021-06-08)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.8.0...v1.9.0)

**Closed issues:**

- Provide a way to customize the button bar in detail views [\#312](https://github.com/rero/ng-core/issues/312)
- Add permissions to delete or add items in list in editor [\#311](https://github.com/rero/ng-core/issues/311)
- Update browserlist [\#94](https://github.com/rero/ng-core/issues/94)

**Merged pull requests:**

- markdown: fix pipe [\#407](https://github.com/rero/ng-core/pull/407) ([sebastiendeleze](https://github.com/sebastiendeleze))
- translations: update catalog [\#406](https://github.com/rero/ng-core/pull/406) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: add selectors [\#405](https://github.com/rero/ng-core/pull/405) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: add context for remote typeahead [\#403](https://github.com/rero/ng-core/pull/403) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v1.8.0](https://github.com/rero/ng-core/tree/v1.8.0) (2021-05-15)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.7.1...v1.8.0)

**Merged pull requests:**

- translations: update catalog [\#397](https://github.com/rero/ng-core/pull/397) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: add support for multiple select [\#396](https://github.com/rero/ng-core/pull/396) ([sebastiendeleze](https://github.com/sebastiendeleze))
- dependencies: fix security issues [\#395](https://github.com/rero/ng-core/pull/395) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: add validation action [\#387](https://github.com/rero/ng-core/pull/387) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: select with options tree [\#381](https://github.com/rero/ng-core/pull/381) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v1.7.1](https://github.com/rero/ng-core/tree/v1.7.1) (2021-05-05)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.7.0...v1.7.1)

**Fixed bugs:**

- oneOf value is not selected when the model contains saved object [\#385](https://github.com/rero/ng-core/issues/385)

**Merged pull requests:**

- translations: update catalog [\#390](https://github.com/rero/ng-core/pull/390) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v1.7.0](https://github.com/rero/ng-core/tree/v1.7.0) (2021-04-16)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.6.0...v1.7.0)

**Merged pull requests:**

- translations: update catalog [\#380](https://github.com/rero/ng-core/pull/380) ([sebastiendeleze](https://github.com/sebastiendeleze))
- project: update dependencies [\#377](https://github.com/rero/ng-core/pull/377) ([sebastiendeleze](https://github.com/sebastiendeleze))
- aggregation: make the name customizable [\#375](https://github.com/rero/ng-core/pull/375) ([Garfield-fr](https://github.com/Garfield-fr))
- dependencies: fix warning on build [\#374](https://github.com/rero/ng-core/pull/374) ([Garfield-fr](https://github.com/Garfield-fr))
- editor: count chars and words in textarea [\#370](https://github.com/rero/ng-core/pull/370) ([sebastiendeleze](https://github.com/sebastiendeleze))
- search: support for search filters [\#369](https://github.com/rero/ng-core/pull/369) ([sebastiendeleze](https://github.com/sebastiendeleze))
- records: typeahead suggestions [\#367](https://github.com/rero/ng-core/pull/367) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v1.6.0](https://github.com/rero/ng-core/tree/v1.6.0) (2021-03-16)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.5.0...v1.6.0)

**Merged pull requests:**

- editor: some fields should not submit the form [\#365](https://github.com/rero/ng-core/pull/365) ([jma](https://github.com/jma))
- search: fix search filters [\#363](https://github.com/rero/ng-core/pull/363) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: improve typeahead [\#362](https://github.com/rero/ng-core/pull/362) ([sebastiendeleze](https://github.com/sebastiendeleze))
- security: update dependencies [\#361](https://github.com/rero/ng-core/pull/361) ([sebastiendeleze](https://github.com/sebastiendeleze))
- search: fix second filter selection [\#359](https://github.com/rero/ng-core/pull/359) ([sebastiendeleze](https://github.com/sebastiendeleze))
- security: update dependencies [\#358](https://github.com/rero/ng-core/pull/358) ([jma](https://github.com/jma))
- resources: add a config for resource context [\#357](https://github.com/rero/ng-core/pull/357) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v1.5.0](https://github.com/rero/ng-core/tree/v1.5.0) (2021-03-03)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.4.0...v1.5.0)

**Implemented enhancements:**

- resources: customize the delete message [\#429](https://github.com/rero/ng-core/pull/429) ([Garfield-fr](https://github.com/Garfield-fr))

**Merged pull requests:**

- app: export error interface [\#355](https://github.com/rero/ng-core/pull/355) ([Garfield-fr](https://github.com/Garfield-fr))
- tests: add id html attributes for cypress tests [\#348](https://github.com/rero/ng-core/pull/348) ([AoNoOokami](https://github.com/AoNoOokami))
- records: display no record message [\#428](https://github.com/rero/ng-core/pull/428) ([sebastiendeleze](https://github.com/sebastiendeleze))
- search: fix aggregations filters error [\#427](https://github.com/rero/ng-core/pull/427) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v1.4.0](https://github.com/rero/ng-core/tree/v1.4.0) (2021-02-10)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.3.0...v1.4.0)

**Implemented enhancements:**

- Validators should return AbstractValidators with nodev12 [\#349](https://github.com/rero/ng-core/issues/349)

**Closed issues:**

- Property with hide expression cannot be added [\#328](https://github.com/rero/ng-core/issues/328)
- Hidden sub-property with hide expression [\#327](https://github.com/rero/ng-core/issues/327)
- Read-only properties are changeable in editor [\#325](https://github.com/rero/ng-core/issues/325)
- Additional border is displayed for object types [\#248](https://github.com/rero/ng-core/issues/248)
- Object data are not cleaned correctly when the property is removed [\#242](https://github.com/rero/ng-core/issues/242)

**Merged pull requests:**

- translations: update catalog [\#352](https://github.com/rero/ng-core/pull/352) ([sebastiendeleze](https://github.com/sebastiendeleze))
- validators: fix custom validators return type [\#350](https://github.com/rero/ng-core/pull/350) ([zannkukai](https://github.com/zannkukai))
- editor: fix issues [\#338](https://github.com/rero/ng-core/pull/338) ([jma](https://github.com/jma))

## [v1.3.0](https://github.com/rero/ng-core/tree/v1.3.0) (2021-02-03)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.2.0...v1.3.0)

**Implemented enhancements:**

- files: set default upload max size [\#347](https://github.com/rero/ng-core/pull/347) ([sebastiendeleze](https://github.com/sebastiendeleze))
- search list: improve export button [\#384](https://github.com/rero/ng-core/pull/384) ([lauren-d](https://github.com/lauren-d))

**Closed issues:**

- Permissions pages creation [\#155](https://github.com/rero/ng-core/issues/155)

**Merged pull requests:**

- gh actions: set the stale workflow [\#345](https://github.com/rero/ng-core/pull/345) ([sebastiendeleze](https://github.com/sebastiendeleze))
- tests: fix cypress tests [\#344](https://github.com/rero/ng-core/pull/344) ([AoNoOokami](https://github.com/AoNoOokami))
- editor: add min/max keys validator on object [\#409](https://github.com/rero/ng-core/pull/409) ([zannkukai](https://github.com/zannkukai))
- Translations update from Weblate [\#401](https://github.com/rero/ng-core/pull/401) ([weblate](https://github.com/weblate))
- editor: add markdown editor field [\#398](https://github.com/rero/ng-core/pull/398) ([sebastiendeleze](https://github.com/sebastiendeleze))
- search: improve filter configuration [\#383](https://github.com/rero/ng-core/pull/383) ([Garfield-fr](https://github.com/Garfield-fr))

## [v1.2.0](https://github.com/rero/ng-core/tree/v1.2.0) (2021-01-25)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.1.2...v1.2.0)

**Implemented enhancements:**

- Match the user interface to guidelines [\#156](https://github.com/rero/ng-core/issues/156)
- Change badge Travis CI --\> Github Actions [\#127](https://github.com/rero/ng-core/issues/127)

**Fixed bugs:**

- Tooltips are sometimes displayed twice [\#196](https://github.com/rero/ng-core/issues/196)

**Closed issues:**

- Hidden property with a default value is still displayed [\#329](https://github.com/rero/ng-core/issues/329)

**Merged pull requests:**

- security: update dependencies [\#343](https://github.com/rero/ng-core/pull/343) ([sebastiendeleze](https://github.com/sebastiendeleze))
- bug: correct dropdown menu issue and modal tester config. [\#341](https://github.com/rero/ng-core/pull/341) ([zannkukai](https://github.com/zannkukai))
- dependencies: update and fix vulnerabilities [\#340](https://github.com/rero/ng-core/pull/340) ([jma](https://github.com/jma))
- editor: fix horizontal wrapper [\#339](https://github.com/rero/ng-core/pull/339) ([zannkukai](https://github.com/zannkukai))
- template: display of the form after loading the data [\#389](https://github.com/rero/ng-core/pull/389) ([Garfield-fr](https://github.com/Garfield-fr))
- editor: add custom validators support [\#354](https://github.com/rero/ng-core/pull/354) ([jma](https://github.com/jma))

## [v1.1.2](https://github.com/rero/ng-core/tree/v1.1.2) (2020-12-16)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.1.1...v1.1.2)

**Merged pull requests:**

- translations: update catalogs [\#334](https://github.com/rero/ng-core/pull/334) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v1.1.1](https://github.com/rero/ng-core/tree/v1.1.1) (2020-12-16)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.1.0...v1.1.1)

**Closed issues:**

- Simple properties in lists are never validated [\#326](https://github.com/rero/ng-core/issues/326)
- Hidden subfield is not selectable [\#247](https://github.com/rero/ng-core/issues/247)
- No request button in detailed view [\#146](https://github.com/rero/ng-core/issues/146)

**Merged pull requests:**

- records: move back link in record detail [\#331](https://github.com/rero/ng-core/pull/331) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: add issues in tester [\#324](https://github.com/rero/ng-core/pull/324) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v1.1.0](https://github.com/rero/ng-core/tree/v1.1.0) (2020-12-11)

[Full Changelog](https://github.com/rero/ng-core/compare/v1.0.0...v1.1.0)

**Merged pull requests:**

- search: fix multiple backend call [\#317](https://github.com/rero/ng-core/pull/317) ([jma](https://github.com/jma))
- menu: add query parameters [\#316](https://github.com/rero/ng-core/pull/316) ([Garfield-fr](https://github.com/Garfield-fr))
- search: improve facet design. [\#315](https://github.com/rero/ng-core/pull/315) ([zannkukai](https://github.com/zannkukai))

## [v1.0.0](https://github.com/rero/ng-core/tree/v1.0.0) (2020-12-02)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.15.0...v1.0.0)

**Implemented enhancements:**

- Remove unnecessary record property in detail component [\#121](https://github.com/rero/ng-core/issues/121)

**Fixed bugs:**

- Detail view component doesn't listen to changes in url [\#142](https://github.com/rero/ng-core/issues/142)
- result counter use plural even if search return only 1 result [\#321](https://github.com/rero/ng-core/issues/321)

**Closed issues:**

- Configure a proxy for the tester to avoid errors on first call to fake API [\#257](https://github.com/rero/ng-core/issues/257)
- Upgrade ngx-formly to latest version [\#254](https://github.com/rero/ng-core/issues/254)
- Use yarn instead of npm [\#1](https://github.com/rero/ng-core/issues/1)
- "start" and "end" arguments are not use in TimeValidator.greaterThanValidator [\#320](https://github.com/rero/ng-core/issues/320)

**Merged pull requests:**

- toggle-switch: translate label and description [\#314](https://github.com/rero/ng-core/pull/314) ([Garfield-fr](https://github.com/Garfield-fr))
- form: improve error message [\#313](https://github.com/rero/ng-core/pull/313) ([Garfield-fr](https://github.com/Garfield-fr))
- search: remove total count on tab [\#337](https://github.com/rero/ng-core/pull/337) ([Garfield-fr](https://github.com/Garfield-fr))
- menu: improve menu generation management [\#335](https://github.com/rero/ng-core/pull/335) ([zannkukai](https://github.com/zannkukai))
- templates: restrict template loading to resource creation. [\#332](https://github.com/rero/ng-core/pull/332) ([zannkukai](https://github.com/zannkukai))
- validators: fix greaterThan validator [\#323](https://github.com/rero/ng-core/pull/323) ([zannkukai](https://github.com/zannkukai))
- search: fix result counter [\#322](https://github.com/rero/ng-core/pull/322) ([zannkukai](https://github.com/zannkukai))
- editor: fix save alternative problem. [\#319](https://github.com/rero/ng-core/pull/319) ([zannkukai](https://github.com/zannkukai))

## [v0.15.0](https://github.com/rero/ng-core/tree/v0.15.0) (2020-11-27)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.14.2...v0.15.0)

**Implemented enhancements:**

- menu: add prefix and suffix [\#306](https://github.com/rero/ng-core/pull/306) ([Garfield-fr](https://github.com/Garfield-fr))

**Closed issues:**

- Create an example of the editor with a local JSONSchema [\#115](https://github.com/rero/ng-core/issues/115)

**Merged pull requests:**

- translations: update catalogs [\#309](https://github.com/rero/ng-core/pull/309) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: display a label in typeahead suggestions [\#307](https://github.com/rero/ng-core/pull/307) ([sebastiendeleze](https://github.com/sebastiendeleze))
- search: fix search result navigation [\#330](https://github.com/rero/ng-core/pull/330) ([jma](https://github.com/jma))
- search: fix missing pre filters behind the export button [\#318](https://github.com/rero/ng-core/pull/318) ([lauren-d](https://github.com/lauren-d))
- dependency: update to angular 11 [\#308](https://github.com/rero/ng-core/pull/308) ([jma](https://github.com/jma))
- editor: add schema example in the demo application [\#249](https://github.com/rero/ng-core/pull/249) ([jma](https://github.com/jma))

## [v0.14.2](https://github.com/rero/ng-core/tree/v0.14.2) (2020-11-20)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.14.1...v0.14.2)

## [v0.14.1](https://github.com/rero/ng-core/tree/v0.14.1) (2020-11-13)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.14.0...v0.14.1)

**Fixed bugs:**

- editor: fix options translation problems. [\#304](https://github.com/rero/ng-core/pull/304) ([zannkukai](https://github.com/zannkukai))

**Merged pull requests:**

- documents: translate files metadata [\#301](https://github.com/rero/ng-core/pull/301) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: fix cancel button behavior. [\#303](https://github.com/rero/ng-core/pull/303) ([zannkukai](https://github.com/zannkukai))

## [v0.14.0](https://github.com/rero/ng-core/tree/v0.14.0) (2020-11-12)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.13.0...v0.14.0)

**Merged pull requests:**

- release: version 0.14.0 [\#300](https://github.com/rero/ng-core/pull/300) ([sebastiendeleze](https://github.com/sebastiendeleze))
- translations: update catalogs [\#298](https://github.com/rero/ng-core/pull/298) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: fix hide or show empty fields method [\#297](https://github.com/rero/ng-core/pull/297) ([sebastiendeleze](https://github.com/sebastiendeleze))
- records: add multiple pre filters support [\#299](https://github.com/rero/ng-core/pull/299) ([jma](https://github.com/jma))

## [v0.13.0](https://github.com/rero/ng-core/tree/v0.13.0) (2020-11-02)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.12.2...v0.13.0)

**Merged pull requests:**

- translations: update catalogs [\#295](https://github.com/rero/ng-core/pull/295) ([sebastiendeleze](https://github.com/sebastiendeleze))
- files: fix metadata edition [\#294](https://github.com/rero/ng-core/pull/294) ([sebastiendeleze](https://github.com/sebastiendeleze))
- widget: sort list widget. [\#293](https://github.com/rero/ng-core/pull/293) ([zannkukai](https://github.com/zannkukai))
- search: improve autocompletion [\#292](https://github.com/rero/ng-core/pull/292) ([Garfield-fr](https://github.com/Garfield-fr))
- editor: restore default value for hidden field [\#291](https://github.com/rero/ng-core/pull/291) ([jma](https://github.com/jma))
- editor: fix toggle wrapper field control behavior [\#289](https://github.com/rero/ng-core/pull/289) ([zannkukai](https://github.com/zannkukai))

## [v0.12.2](https://github.com/rero/ng-core/tree/v0.12.2) (2020-10-26)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.12.1...v0.12.2)

**Merged pull requests:**

- search: add tooltip on delete button of brief view [\#288](https://github.com/rero/ng-core/pull/288) ([Garfield-fr](https://github.com/Garfield-fr))
- permissions: fix permissions on the configuration [\#287](https://github.com/rero/ng-core/pull/287) ([Garfield-fr](https://github.com/Garfield-fr))

## [v0.12.1](https://github.com/rero/ng-core/tree/v0.12.1) (2020-10-21)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.12.0...v0.12.1)

**Merged pull requests:**

- record: fix type query with index on getRecord [\#286](https://github.com/rero/ng-core/pull/286) ([Garfield-fr](https://github.com/Garfield-fr))
- editor: fix toggle wrapper if multiple [\#285](https://github.com/rero/ng-core/pull/285) ([zannkukai](https://github.com/zannkukai))

## [v0.12.0](https://github.com/rero/ng-core/tree/v0.12.0) (2020-10-19)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.11.1...v0.12.0)

**Merged pull requests:**

- translations: update catalogs [\#284](https://github.com/rero/ng-core/pull/284) ([sebastiendeleze](https://github.com/sebastiendeleze))
- Tabs: several tabs on the same index. [\#283](https://github.com/rero/ng-core/pull/283) ([Garfield-fr](https://github.com/Garfield-fr))
- select widget: improve select with sort [\#281](https://github.com/rero/ng-core/pull/281) ([Garfield-fr](https://github.com/Garfield-fr))

## [v0.11.1](https://github.com/rero/ng-core/tree/v0.11.1) (2020-10-12)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.11.0...v0.11.1)

**Merged pull requests:**

- validator: fix date validators [\#280](https://github.com/rero/ng-core/pull/280) ([Garfield-fr](https://github.com/Garfield-fr))

## [v0.11.0](https://github.com/rero/ng-core/tree/v0.11.0) (2020-10-08)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.10.1...v0.11.0)

**Merged pull requests:**

- editor: improve typeahead and add new date validators [\#279](https://github.com/rero/ng-core/pull/279) ([Garfield-fr](https://github.com/Garfield-fr))
- record search: implement ng-content on page [\#278](https://github.com/rero/ng-core/pull/278) ([Garfield-fr](https://github.com/Garfield-fr))
- Us1642 templates [\#273](https://github.com/rero/ng-core/pull/273) ([zannkukai](https://github.com/zannkukai))

## [v0.10.1](https://github.com/rero/ng-core/tree/v0.10.1) (2020-10-02)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.10.0...v0.10.1)

**Merged pull requests:**

- translations: update catalogs [\#276](https://github.com/rero/ng-core/pull/276) ([sebastiendeleze](https://github.com/sebastiendeleze))
- extension: Improve process options [\#275](https://github.com/rero/ng-core/pull/275) ([Garfield-fr](https://github.com/Garfield-fr))

## [v0.10.0](https://github.com/rero/ng-core/tree/v0.10.0) (2020-09-21)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.9.0...v0.10.0)

**Merged pull requests:**

- translations: update catalogs [\#271](https://github.com/rero/ng-core/pull/271) ([sebastiendeleze](https://github.com/sebastiendeleze))
- records: update files metadata [\#270](https://github.com/rero/ng-core/pull/270) ([sebastiendeleze](https://github.com/sebastiendeleze))
- export: fix urlencode at export [\#267](https://github.com/rero/ng-core/pull/267) ([benerken](https://github.com/benerken))
- Translations update from Weblate [\#266](https://github.com/rero/ng-core/pull/266) ([weblate](https://github.com/weblate))
- aggregations: display simple filter [\#265](https://github.com/rero/ng-core/pull/265) ([sebastiendeleze](https://github.com/sebastiendeleze))
- security: update dependencies [\#264](https://github.com/rero/ng-core/pull/264) ([sebastiendeleze](https://github.com/sebastiendeleze))
- records: validate data during editor submission [\#263](https://github.com/rero/ng-core/pull/263) ([sebastiendeleze](https://github.com/sebastiendeleze))
- records: edit metadata of files [\#262](https://github.com/rero/ng-core/pull/262) ([sebastiendeleze](https://github.com/sebastiendeleze))
- tester: add proxies for API calls [\#261](https://github.com/rero/ng-core/pull/261) ([sebastiendeleze](https://github.com/sebastiendeleze))
- record: added a function to convert "total hits" for Elasticsearch [\#260](https://github.com/rero/ng-core/pull/260) ([Garfield-fr](https://github.com/Garfield-fr))
- menu: add menu generation [\#256](https://github.com/rero/ng-core/pull/256) ([Garfield-fr](https://github.com/Garfield-fr))

## [v0.9.0](https://github.com/rero/ng-core/tree/v0.9.0) (2020-09-08)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.8.0...v0.9.0)

**Implemented enhancements:**

- Removes console logs when API calls fail. [\#167](https://github.com/rero/ng-core/issues/167)

**Fixed bugs:**

- Switches don't work in editors [\#213](https://github.com/rero/ng-core/issues/213)

**Closed issues:**

- group property for options in select are not displayed anymore [\#243](https://github.com/rero/ng-core/issues/243)
- Ability to add, edit or delete files associated to record [\#202](https://github.com/rero/ng-core/issues/202)
- Provide a configuration for handling errors on API calls [\#168](https://github.com/rero/ng-core/issues/168)

**Merged pull requests:**

- translations: update catalogs [\#255](https://github.com/rero/ng-core/pull/255) ([sebastiendeleze](https://github.com/sebastiendeleze))
- translations: update catalogs [\#253](https://github.com/rero/ng-core/pull/253) ([sebastiendeleze](https://github.com/sebastiendeleze))
- security: update dependencies [\#252](https://github.com/rero/ng-core/pull/252) ([sebastiendeleze](https://github.com/sebastiendeleze))
- Translations update from Weblate [\#251](https://github.com/rero/ng-core/pull/251) ([weblate](https://github.com/weblate))
- records: search on specific fields [\#245](https://github.com/rero/ng-core/pull/245) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: fix options groups for select boxes [\#244](https://github.com/rero/ng-core/pull/244) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: avoid loading the whole bootstrap library. [\#241](https://github.com/rero/ng-core/pull/241) ([sebastiendeleze](https://github.com/sebastiendeleze))
- records: files management [\#210](https://github.com/rero/ng-core/pull/210) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v0.8.0](https://github.com/rero/ng-core/tree/v0.8.0) (2020-08-18)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.7.0...v0.8.0)

**Merged pull requests:**

- editor: improve sorting of selects [\#240](https://github.com/rero/ng-core/pull/240) ([Garfield-fr](https://github.com/Garfield-fr))
- security: update dependencies [\#239](https://github.com/rero/ng-core/pull/239) ([sebastiendeleze](https://github.com/sebastiendeleze))
- formly: improve id generator [\#238](https://github.com/rero/ng-core/pull/238) ([Garfield-fr](https://github.com/Garfield-fr))
- wrapper : remove description under toggle wrapper. [\#237](https://github.com/rero/ng-core/pull/237) ([zannkukai](https://github.com/zannkukai))
- editor: add a typeahead component [\#236](https://github.com/rero/ng-core/pull/236) ([jma](https://github.com/jma))
- editor: fix ToggleSwitch & DatePicker  [\#235](https://github.com/rero/ng-core/pull/235) ([zannkukai](https://github.com/zannkukai))
- editor: fix hidden field with value from the model [\#234](https://github.com/rero/ng-core/pull/234) ([jma](https://github.com/jma))
- template: add id html attribute for cypress usage [\#233](https://github.com/rero/ng-core/pull/233) ([AoNoOokami](https://github.com/AoNoOokami))
- editor: implement specific id attribute for formly fields [\#229](https://github.com/rero/ng-core/pull/229) ([AoNoOokami](https://github.com/AoNoOokami))

## [v0.7.0](https://github.com/rero/ng-core/tree/v0.7.0) (2020-07-30)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.6.0...v0.7.0)

**Merged pull requests:**

- release: version 0.7.0 [\#231](https://github.com/rero/ng-core/pull/231) ([jma](https://github.com/jma))
- Maj us1542 better editor [\#230](https://github.com/rero/ng-core/pull/230) ([jma](https://github.com/jma))
- search list: fix export urls [\#228](https://github.com/rero/ng-core/pull/228) ([jma](https://github.com/jma))
- translations: update catalogs [\#226](https://github.com/rero/ng-core/pull/226) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: add ordered property for definitions [\#224](https://github.com/rero/ng-core/pull/224) ([jma](https://github.com/jma))
- editor: add new output when the editor is loaded [\#223](https://github.com/rero/ng-core/pull/223) ([jma](https://github.com/jma))
- documentation: add a weblate badge [\#222](https://github.com/rero/ng-core/pull/222) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v0.6.0](https://github.com/rero/ng-core/tree/v0.6.0) (2020-07-21)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.5.0...v0.6.0)

**Merged pull requests:**

- records: handle errors [\#225](https://github.com/rero/ng-core/pull/225) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: fix async select translations [\#221](https://github.com/rero/ng-core/pull/221) ([jma](https://github.com/jma))
- project: update ngx-formly to v5.9.1 [\#220](https://github.com/rero/ng-core/pull/220) ([AoNoOokami](https://github.com/AoNoOokami))
- editor: fix toggle switch issue [\#219](https://github.com/rero/ng-core/pull/219) ([sebastiendeleze](https://github.com/sebastiendeleze))
- security: update dependencies [\#218](https://github.com/rero/ng-core/pull/218) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: fix asynchronous translations options [\#217](https://github.com/rero/ng-core/pull/217) ([jma](https://github.com/jma))
- project: downgrade ngx-spinner version [\#216](https://github.com/rero/ng-core/pull/216) ([lauren-d](https://github.com/lauren-d))
- editor: fix 'oneOf' behaviour [\#215](https://github.com/rero/ng-core/pull/215) ([AoNoOokami](https://github.com/AoNoOokami))
- search: add button to export results [\#212](https://github.com/rero/ng-core/pull/212) ([lauren-d](https://github.com/lauren-d))
- security: update dependencies [\#209](https://github.com/rero/ng-core/pull/209) ([sebastiendeleze](https://github.com/sebastiendeleze))
- project: add `ngx-spinner` library [\#208](https://github.com/rero/ng-core/pull/208) ([sebastiendeleze](https://github.com/sebastiendeleze))
- menu: add Id option for menu and submenu [\#206](https://github.com/rero/ng-core/pull/206) ([blankoworld](https://github.com/blankoworld))
- autocomplete: close the suggestion list [\#205](https://github.com/rero/ng-core/pull/205) ([jma](https://github.com/jma))
- editor: fix translation [\#204](https://github.com/rero/ng-core/pull/204) ([Garfield-fr](https://github.com/Garfield-fr))
- security: update dependencies [\#200](https://github.com/rero/ng-core/pull/200) ([sebastiendeleze](https://github.com/sebastiendeleze))
- form: add the possibility to order a select menu [\#199](https://github.com/rero/ng-core/pull/199) ([Garfield-fr](https://github.com/Garfield-fr))
- editor: fix problem with jump to [\#198](https://github.com/rero/ng-core/pull/198) ([zannkukai](https://github.com/zannkukai))
- tester: point to a fake API [\#197](https://github.com/rero/ng-core/pull/197) ([sebastiendeleze](https://github.com/sebastiendeleze))
- record: add permissions parameter to global control access [\#137](https://github.com/rero/ng-core/pull/137) ([Garfield-fr](https://github.com/Garfield-fr))

## [v0.5.0](https://github.com/rero/ng-core/tree/v0.5.0) (2020-06-25)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.4.0...v0.5.0)

**Merged pull requests:**

- search: fix aggregation range [\#195](https://github.com/rero/ng-core/pull/195) ([sebastiendeleze](https://github.com/sebastiendeleze))
- search: make the number of results configurable [\#194](https://github.com/rero/ng-core/pull/194) ([jma](https://github.com/jma))
- record: allow to use headers in getRecord pipe [\#193](https://github.com/rero/ng-core/pull/193) ([AoNoOokami](https://github.com/AoNoOokami))
- menu: add prefix and suffix options on submenu item [\#192](https://github.com/rero/ng-core/pull/192) ([zannkukai](https://github.com/zannkukai))

## [v0.4.0](https://github.com/rero/ng-core/tree/v0.4.0) (2020-06-19)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.3.0...v0.4.0)

**Merged pull requests:**

- detailed view: redirect after record deletion [\#191](https://github.com/rero/ng-core/pull/191) ([Garfield-fr](https://github.com/Garfield-fr))

## [v0.3.0](https://github.com/rero/ng-core/tree/v0.3.0) (2020-06-19)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.2.4...v0.3.0)

**Merged pull requests:**

- search: aggregation slider [\#190](https://github.com/rero/ng-core/pull/190) ([sebastiendeleze](https://github.com/sebastiendeleze))
- validator : add custom unique validator for complex object. [\#189](https://github.com/rero/ng-core/pull/189) ([zannkukai](https://github.com/zannkukai))
- editor: translate the JSONSchema messages [\#187](https://github.com/rero/ng-core/pull/187) ([jma](https://github.com/jma))
- merge US1296 to dev \(UX of editor\) [\#186](https://github.com/rero/ng-core/pull/186) ([AoNoOokami](https://github.com/AoNoOokami))

## [v0.2.4](https://github.com/rero/ng-core/tree/v0.2.4) (2020-05-26)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.2.3...v0.2.4)

**Closed issues:**

- Error after records creation [\#179](https://github.com/rero/ng-core/issues/179)
- Multiple languages support [\#58](https://github.com/rero/ng-core/issues/58)
- Guessing current locale [\#4](https://github.com/rero/ng-core/issues/4)

**Merged pull requests:**

- editor: fix preprocessRecord calls [\#185](https://github.com/rero/ng-core/pull/185) ([zannkukai](https://github.com/zannkukai))
- translations: add http translations support [\#183](https://github.com/rero/ng-core/pull/183) ([jma](https://github.com/jma))
- editor: adapt editor according to UX chart [\#181](https://github.com/rero/ng-core/pull/181) ([zannkukai](https://github.com/zannkukai))
- utils : update extractIdOnRef if value is null. [\#180](https://github.com/rero/ng-core/pull/180) ([zannkukai](https://github.com/zannkukai))
- search input: set focus on search input by default [\#178](https://github.com/rero/ng-core/pull/178) ([AoNoOokami](https://github.com/AoNoOokami))

## [v0.2.3](https://github.com/rero/ng-core/tree/v0.2.3) (2020-04-30)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.2.2...v0.2.3)

**Merged pull requests:**

- autocomplete: fix suggestions list [\#177](https://github.com/rero/ng-core/pull/177) ([jma](https://github.com/jma))

## [v0.2.2](https://github.com/rero/ng-core/tree/v0.2.2) (2020-04-27)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.2.1...v0.2.2)

**Merged pull requests:**

- autocomplete: fix suggestions are not displayed [\#176](https://github.com/rero/ng-core/pull/176) ([jma](https://github.com/jma))

## [v0.2.1](https://github.com/rero/ng-core/tree/v0.2.1) (2020-04-23)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.2.0...v0.2.1)

**Merged pull requests:**

- editor: change size in unique value check [\#175](https://github.com/rero/ng-core/pull/175) ([sebastiendeleze](https://github.com/sebastiendeleze))
- document: filter search by organisation [\#174](https://github.com/rero/ng-core/pull/174) ([AoNoOokami](https://github.com/AoNoOokami))

## [v0.2.0](https://github.com/rero/ng-core/tree/v0.2.0) (2020-04-15)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.1.0...v0.2.0)

**Closed issues:**

- Adds underscore before each property and method [\#162](https://github.com/rero/ng-core/issues/162)
- Remove "public" keyword before properties [\#161](https://github.com/rero/ng-core/issues/161)
- Change title in all headers [\#160](https://github.com/rero/ng-core/issues/160)

**Merged pull requests:**

- project: update properties and methods scopes [\#173](https://github.com/rero/ng-core/pull/173) ([sebastiendeleze](https://github.com/sebastiendeleze))
- project: update license headers [\#172](https://github.com/rero/ng-core/pull/172) ([sebastiendeleze](https://github.com/sebastiendeleze))
- translations: translate values for enum fields [\#171](https://github.com/rero/ng-core/pull/171) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v0.1.0](https://github.com/rero/ng-core/tree/v0.1.0) (2020-04-08)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.34...v0.1.0)

**Fixed bugs:**

- Problem when switching quickly from a resource type to another [\#169](https://github.com/rero/ng-core/issues/169)

**Merged pull requests:**

- search: fix side effect when the resource type changes [\#170](https://github.com/rero/ng-core/pull/170) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: fix tests [\#166](https://github.com/rero/ng-core/pull/166) ([jma](https://github.com/jma))
- project: fix security issues [\#165](https://github.com/rero/ng-core/pull/165) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: fix missing stars for required fields [\#163](https://github.com/rero/ng-core/pull/163) ([jma](https://github.com/jma))
- Translate '/projects/rero/ng-core/src/lib/translate/i18n/en\_US.json' in 'ar' [\#159](https://github.com/rero/ng-core/pull/159) ([transifex-integration[bot]](https://github.com/apps/transifex-integration))
- search: fix query with trailing and leading space [\#158](https://github.com/rero/ng-core/pull/158) ([AoNoOokami](https://github.com/AoNoOokami))
- search: add nested aggregations support [\#157](https://github.com/rero/ng-core/pull/157) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: add a new event when the model change [\#154](https://github.com/rero/ng-core/pull/154) ([jma](https://github.com/jma))
- routing: change adminMode parameter boolean to observable [\#140](https://github.com/rero/ng-core/pull/140) ([Garfield-fr](https://github.com/Garfield-fr))

## [v0.0.34](https://github.com/rero/ng-core/tree/v0.0.34) (2020-03-23)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.33...v0.0.34)

**Merged pull requests:**

- toggle-wrapper: fix issue with single child [\#152](https://github.com/rero/ng-core/pull/152) ([zannkukai](https://github.com/zannkukai))
- Translate '/projects/rero/ng-core/src/lib/translate/i18n/en\_US.json' in 'it' [\#150](https://github.com/rero/ng-core/pull/150) ([transifex-integration[bot]](https://github.com/apps/transifex-integration))
- Translate '/projects/rero/ng-core/src/lib/translate/i18n/en\_US.json' in 'en' [\#149](https://github.com/rero/ng-core/pull/149) ([transifex-integration[bot]](https://github.com/apps/transifex-integration))
- Translate '/projects/rero/ng-core/src/lib/translate/i18n/en\_US.json' in 'fr' [\#148](https://github.com/rero/ng-core/pull/148) ([transifex-integration[bot]](https://github.com/apps/transifex-integration))
- Translate '/projects/rero/ng-core/src/lib/translate/i18n/en\_US.json' in 'de' [\#147](https://github.com/rero/ng-core/pull/147) ([transifex-integration[bot]](https://github.com/apps/transifex-integration))
- editor: fix toggle wrapper behavior [\#145](https://github.com/rero/ng-core/pull/145) ([zannkukai](https://github.com/zannkukai))
- Translate '/projects/rero/ng-core/src/lib/translate/i18n/en\_US.json' in 'nl' [\#144](https://github.com/rero/ng-core/pull/144) ([transifex-integration[bot]](https://github.com/apps/transifex-integration))
- Translate '/projects/rero/ng-core/src/lib/translate/i18n/en\_US.json' in 'es' [\#143](https://github.com/rero/ng-core/pull/143) ([transifex-integration[bot]](https://github.com/apps/transifex-integration))
- editor: improve resource creation validation message [\#141](https://github.com/rero/ng-core/pull/141) ([AoNoOokami](https://github.com/AoNoOokami))
- Translate '/projects/rero/ng-core/src/lib/translate/i18n/en\_US.json' in 'ar' [\#139](https://github.com/rero/ng-core/pull/139) ([transifex-integration[bot]](https://github.com/apps/transifex-integration))
- component: add "read more" component [\#138](https://github.com/rero/ng-core/pull/138) ([benerken](https://github.com/benerken))

## [v0.0.33](https://github.com/rero/ng-core/tree/v0.0.33) (2020-02-14)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.32...v0.0.33)

**Merged pull requests:**

- editor: fix formly extension call with aot [\#136](https://github.com/rero/ng-core/pull/136) ([jma](https://github.com/jma))

## [v0.0.32](https://github.com/rero/ng-core/tree/v0.0.32) (2020-02-13)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.31...v0.0.32)

## [v0.0.31](https://github.com/rero/ng-core/tree/v0.0.31) (2020-02-13)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.30...v0.0.31)

**Merged pull requests:**

- editor: fix add fields [\#135](https://github.com/rero/ng-core/pull/135) ([AoNoOokami](https://github.com/AoNoOokami))
- editor: fix field visibility on the model change [\#134](https://github.com/rero/ng-core/pull/134) ([jma](https://github.com/jma))
- Translate '/projects/rero/ng-core/src/lib/translate/i18n/en\_US.json' in 'it' [\#133](https://github.com/rero/ng-core/pull/133) ([transifex-integration[bot]](https://github.com/apps/transifex-integration))
- Translate '/projects/rero/ng-core/src/lib/translate/i18n/en\_US.json' in 'de' [\#132](https://github.com/rero/ng-core/pull/132) ([transifex-integration[bot]](https://github.com/apps/transifex-integration))

## [v0.0.30](https://github.com/rero/ng-core/tree/v0.0.30) (2020-02-05)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.29...v0.0.30)

**Merged pull requests:**

- editor: add class overflow-hidden on field button select [\#131](https://github.com/rero/ng-core/pull/131) ([Garfield-fr](https://github.com/Garfield-fr))
- menu: add option on sub menu to align with a class definition [\#130](https://github.com/rero/ng-core/pull/130) ([Garfield-fr](https://github.com/Garfield-fr))

## [v0.0.29](https://github.com/rero/ng-core/tree/v0.0.29) (2020-01-31)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.28...v0.0.29)

**Merged pull requests:**

- ci: Change badge [\#128](https://github.com/rero/ng-core/pull/128) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: Fix issue in field customization [\#126](https://github.com/rero/ng-core/pull/126) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v0.0.28](https://github.com/rero/ng-core/tree/v0.0.28) (2020-01-30)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.27...v0.0.28)

**Merged pull requests:**

- editor: customize fields by resource [\#125](https://github.com/rero/ng-core/pull/125) ([sebastiendeleze](https://github.com/sebastiendeleze))
- routing: manage routes with classes [\#123](https://github.com/rero/ng-core/pull/123) ([Garfield-fr](https://github.com/Garfield-fr))
- search input: set focus [\#122](https://github.com/rero/ng-core/pull/122) ([AoNoOokami](https://github.com/AoNoOokami))
- editor: new wrapper toggle-switch [\#120](https://github.com/rero/ng-core/pull/120) ([zannkukai](https://github.com/zannkukai))
- documentation: corrections [\#119](https://github.com/rero/ng-core/pull/119) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v0.0.27](https://github.com/rero/ng-core/tree/v0.0.27) (2020-01-21)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.26...v0.0.27)

**Merged pull requests:**

- records: fix record deletion issue [\#118](https://github.com/rero/ng-core/pull/118) ([sebastiendeleze](https://github.com/sebastiendeleze))
- project: export pipes [\#117](https://github.com/rero/ng-core/pull/117) ([sebastiendeleze](https://github.com/sebastiendeleze))
- Translate '/projects/rero/ng-core/src/lib/translate/i18n/en\_US.json' in 'nl' [\#116](https://github.com/rero/ng-core/pull/116) ([transifex-integration[bot]](https://github.com/apps/transifex-integration))
- typehead: fix hidden property [\#114](https://github.com/rero/ng-core/pull/114) ([lauren-d](https://github.com/lauren-d))
- editor: support validator with expression and message [\#113](https://github.com/rero/ng-core/pull/113) ([Garfield-fr](https://github.com/Garfield-fr))
- Translate '/projects/rero/ng-core/src/lib/translate/i18n/en\_US.json' in 'es' [\#112](https://github.com/rero/ng-core/pull/112) ([transifex-integration[bot]](https://github.com/apps/transifex-integration))

## [v0.0.26](https://github.com/rero/ng-core/tree/v0.0.26) (2020-01-15)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.25...v0.0.26)

**Merged pull requests:**

- Translate '/projects/rero/ng-core/src/lib/translate/i18n/en\_US.json' in 'fr' [\#111](https://github.com/rero/ng-core/pull/111) ([transifex-integration[bot]](https://github.com/apps/transifex-integration))
- Translate '/projects/rero/ng-core/src/lib/translate/i18n/en\_US.json' in 'en' [\#110](https://github.com/rero/ng-core/pull/110) ([transifex-integration[bot]](https://github.com/apps/transifex-integration))
- datepicker: fix output value [\#109](https://github.com/rero/ng-core/pull/109) ([Garfield-fr](https://github.com/Garfield-fr))
- project: trigger workflow on pushing pull request [\#108](https://github.com/rero/ng-core/pull/108) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v0.0.25](https://github.com/rero/ng-core/tree/v0.0.25) (2020-01-13)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.24...v0.0.25)

**Merged pull requests:**

- editor: fix initial state [\#107](https://github.com/rero/ng-core/pull/107) ([jma](https://github.com/jma))
- editor: new type datepicker [\#106](https://github.com/rero/ng-core/pull/106) ([Garfield-fr](https://github.com/Garfield-fr))

## [v0.0.24](https://github.com/rero/ng-core/tree/v0.0.24) (2020-01-09)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.23...v0.0.24)

**Merged pull requests:**

- project: update dependency [\#105](https://github.com/rero/ng-core/pull/105) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: expose the model as input component [\#104](https://github.com/rero/ng-core/pull/104) ([jma](https://github.com/jma))
- editor: hide trash button for non long editors [\#103](https://github.com/rero/ng-core/pull/103) ([jma](https://github.com/jma))
- project: configure GitHub actions. [\#102](https://github.com/rero/ng-core/pull/102) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: add process data record [\#101](https://github.com/rero/ng-core/pull/101) ([Garfield-fr](https://github.com/Garfield-fr))

## [v0.0.23](https://github.com/rero/ng-core/tree/v0.0.23) (2020-01-08)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.22...v0.0.23)

**Merged pull requests:**

- fix: correct method to get pid from $ref [\#100](https://github.com/rero/ng-core/pull/100) ([AoNoOokami](https://github.com/AoNoOokami))
- pagination: fix text on first page link [\#99](https://github.com/rero/ng-core/pull/99) ([Garfield-fr](https://github.com/Garfield-fr))
- editor: move to ngx-formly [\#90](https://github.com/rero/ng-core/pull/90) ([jma](https://github.com/jma))

## [v0.0.22](https://github.com/rero/ng-core/tree/v0.0.22) (2019-12-20)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.21...v0.0.22)

**Merged pull requests:**

- records: search responsiveness [\#96](https://github.com/rero/ng-core/pull/96) ([sebastiendeleze](https://github.com/sebastiendeleze))
- localStorage: Improve message on event onSet [\#95](https://github.com/rero/ng-core/pull/95) ([Garfield-fr](https://github.com/Garfield-fr))
- records: search refactor [\#87](https://github.com/rero/ng-core/pull/87) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v0.0.21](https://github.com/rero/ng-core/tree/v0.0.21) (2019-12-20)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.20...v0.0.21)

**Fixed bugs:**

- Changing the number of results fire two REST requests [\#86](https://github.com/rero/ng-core/issues/86)

**Merged pull requests:**

- record: adapt redirection after saving a resource [\#93](https://github.com/rero/ng-core/pull/93) ([sebastiendeleze](https://github.com/sebastiendeleze))
- service: add cypto and local storage functionality [\#92](https://github.com/rero/ng-core/pull/92) ([Garfield-fr](https://github.com/Garfield-fr))
- record: add events on record service [\#91](https://github.com/rero/ng-core/pull/91) ([Garfield-fr](https://github.com/Garfield-fr))
- Translate '/projects/rero/ng-core/src/lib/translate/i18n/en\_US.json' in 'ar' [\#89](https://github.com/rero/ng-core/pull/89) ([transifex-integration[bot]](https://github.com/apps/transifex-integration))
- service: add new service to personalized title and meta html [\#85](https://github.com/rero/ng-core/pull/85) ([Garfield-fr](https://github.com/Garfield-fr))
- search: decrease margins [\#84](https://github.com/rero/ng-core/pull/84) ([sebastiendeleze](https://github.com/sebastiendeleze))
- translation : fix translation problem [\#83](https://github.com/rero/ng-core/pull/83) ([zannkukai](https://github.com/zannkukai))

## [v0.0.20](https://github.com/rero/ng-core/tree/v0.0.20) (2019-12-10)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.19...v0.0.20)

**Merged pull requests:**

- editor: fix mef component [\#82](https://github.com/rero/ng-core/pull/82) ([jma](https://github.com/jma))

## [v0.0.19](https://github.com/rero/ng-core/tree/v0.0.19) (2019-12-10)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.18...v0.0.19)

**Merged pull requests:**

- document: fixes editor [\#81](https://github.com/rero/ng-core/pull/81) ([AoNoOokami](https://github.com/AoNoOokami))
- editor: fixes editor redirection [\#80](https://github.com/rero/ng-core/pull/80) ([jma](https://github.com/jma))
- autocomplete: fix multiple search input in a page [\#79](https://github.com/rero/ng-core/pull/79) ([jma](https://github.com/jma))
- Translate '/projects/rero/ng-core/src/lib/translate/i18n/en\_US.json' in 'it' [\#78](https://github.com/rero/ng-core/pull/78) ([transifex-integration[bot]](https://github.com/apps/transifex-integration))
- pagination: add configuration to customize elements [\#73](https://github.com/rero/ng-core/pull/73) ([Garfield-fr](https://github.com/Garfield-fr))

## [v0.0.18](https://github.com/rero/ng-core/tree/v0.0.18) (2019-12-09)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.17...v0.0.18)

**Merged pull requests:**

- editor: fix update permission [\#77](https://github.com/rero/ng-core/pull/77) ([AoNoOokami](https://github.com/AoNoOokami))
- resource tab label: translation [\#75](https://github.com/rero/ng-core/pull/75) ([Garfield-fr](https://github.com/Garfield-fr))
- general: fix redirection after add, update, delete resource [\#74](https://github.com/rero/ng-core/pull/74) ([Garfield-fr](https://github.com/Garfield-fr))
- Translate '/projects/rero/ng-core/src/lib/translate/i18n/en\_US.json' in 'fr' [\#71](https://github.com/rero/ng-core/pull/71) ([transifex-integration[bot]](https://github.com/apps/transifex-integration))

## [v0.0.17](https://github.com/rero/ng-core/tree/v0.0.17) (2019-12-02)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.16...v0.0.17)

**Merged pull requests:**

- aggregation: Fix more/less link [\#69](https://github.com/rero/ng-core/pull/69) ([Garfield-fr](https://github.com/Garfield-fr))

## [v0.0.16](https://github.com/rero/ng-core/tree/v0.0.16) (2019-11-29)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.15...v0.0.16)

**Merged pull requests:**

- translation: add language translation service and pipe [\#68](https://github.com/rero/ng-core/pull/68) ([Garfield-fr](https://github.com/Garfield-fr))
- aggregation: add possibility to reorder aggregation and limit size [\#67](https://github.com/rero/ng-core/pull/67) ([Garfield-fr](https://github.com/Garfield-fr))

## [v0.0.15](https://github.com/rero/ng-core/tree/v0.0.15) (2019-11-21)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.14...v0.0.15)

**Merged pull requests:**

- editor: can modify a record data before edition [\#65](https://github.com/rero/ng-core/pull/65) ([jma](https://github.com/jma))
- records: add a parameter for sorting records [\#64](https://github.com/rero/ng-core/pull/64) ([sebastiendeleze](https://github.com/sebastiendeleze))
- records: fix result reload after url changes [\#63](https://github.com/rero/ng-core/pull/63) ([jma](https://github.com/jma))
- routing: fix error on production build [\#61](https://github.com/rero/ng-core/pull/61) ([sebastiendeleze](https://github.com/sebastiendeleze))
- module: fix translate module import for lazy loading [\#60](https://github.com/rero/ng-core/pull/60) ([jma](https://github.com/jma))
- template: update pr template [\#59](https://github.com/rero/ng-core/pull/59) ([AoNoOokami](https://github.com/AoNoOokami))

## [v0.0.14](https://github.com/rero/ng-core/tree/v0.0.14) (2019-11-19)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.13...v0.0.14)

**Merged pull requests:**

- editor: allow editor component inheritance [\#54](https://github.com/rero/ng-core/pull/54) ([jma](https://github.com/jma))
- project: modules definitions refactor [\#53](https://github.com/rero/ng-core/pull/53) ([sebastiendeleze](https://github.com/sebastiendeleze))
- routing: fix routing issues [\#52](https://github.com/rero/ng-core/pull/52) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v0.0.13](https://github.com/rero/ng-core/tree/v0.0.13) (2019-11-15)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.12...v0.0.13)

**Fixed bugs:**

- Pagination issues [\#45](https://github.com/rero/ng-core/issues/45)
- Routing issue with custom URLs for detail view [\#35](https://github.com/rero/ng-core/issues/35)

**Closed issues:**

- Securize update route [\#39](https://github.com/rero/ng-core/issues/39)
- Remove icon detail [\#38](https://github.com/rero/ng-core/issues/38)
- Show error on record search [\#3](https://github.com/rero/ng-core/issues/3)
- Observables for permissions checks [\#2](https://github.com/rero/ng-core/issues/2)

**Merged pull requests:**

- records: export RecordUiService [\#51](https://github.com/rero/ng-core/pull/51) ([sebastiendeleze](https://github.com/sebastiendeleze))
- pipe: create a new getRecord pipe [\#50](https://github.com/rero/ng-core/pull/50) ([Garfield-fr](https://github.com/Garfield-fr))
- git: add PR and issue template [\#49](https://github.com/rero/ng-core/pull/49) ([AoNoOokami](https://github.com/AoNoOokami))
- api: custom headers [\#48](https://github.com/rero/ng-core/pull/48) ([sebastiendeleze](https://github.com/sebastiendeleze))
- records: search refactoring [\#47](https://github.com/rero/ng-core/pull/47) ([sebastiendeleze](https://github.com/sebastiendeleze))
- records: remove linkPrefix parameter [\#46](https://github.com/rero/ng-core/pull/46) ([sebastiendeleze](https://github.com/sebastiendeleze))
- resources: check adminMode value in detail component [\#44](https://github.com/rero/ng-core/pull/44) ([sebastiendeleze](https://github.com/sebastiendeleze))
- editor: check permission before showing the editor [\#43](https://github.com/rero/ng-core/pull/43) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v0.0.12](https://github.com/rero/ng-core/tree/v0.0.12) (2019-11-06)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.11...v0.0.12)

**Closed issues:**

- use link with detailUrl as record title and person name [\#23](https://github.com/rero/ng-core/issues/23)
- update environment configuration [\#16](https://github.com/rero/ng-core/issues/16)
- Translations extractor [\#7](https://github.com/rero/ng-core/issues/7)
- Installation steps documentation [\#6](https://github.com/rero/ng-core/issues/6)

**Merged pull requests:**

- records: show error when API is not responding. [\#42](https://github.com/rero/ng-core/pull/42) ([sebastiendeleze](https://github.com/sebastiendeleze))
- records: Fix external link issue [\#41](https://github.com/rero/ng-core/pull/41) ([sebastiendeleze](https://github.com/sebastiendeleze))
- resource: check permissions on detail view [\#37](https://github.com/rero/ng-core/pull/37) ([sebastiendeleze](https://github.com/sebastiendeleze))
- autocomplete: add search input with autocompletion [\#36](https://github.com/rero/ng-core/pull/36) ([jma](https://github.com/jma))
- search: fix url query params changes [\#34](https://github.com/rero/ng-core/pull/34) ([jma](https://github.com/jma))
- project: export custom bootstrap editor lib [\#33](https://github.com/rero/ng-core/pull/33) ([blankoworld](https://github.com/blankoworld))
- editor: fix button validation [\#32](https://github.com/rero/ng-core/pull/32) ([lauren-d](https://github.com/lauren-d))
- editor: fix submit button with async validator [\#31](https://github.com/rero/ng-core/pull/31) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v0.0.11](https://github.com/rero/ng-core/tree/v0.0.11) (2019-10-24)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.10...v0.0.11)

**Merged pull requests:**

- project: documentation [\#30](https://github.com/rero/ng-core/pull/30) ([sebastiendeleze](https://github.com/sebastiendeleze))
- records: add link to detail on brief view title [\#29](https://github.com/rero/ng-core/pull/29) ([sebastiendeleze](https://github.com/sebastiendeleze))
- many: improvements [\#28](https://github.com/rero/ng-core/pull/28) ([Garfield-fr](https://github.com/Garfield-fr))

## [v0.0.10](https://github.com/rero/ng-core/tree/v0.0.10) (2019-10-22)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.9...v0.0.10)

**Merged pull requests:**

- record: add the schemaform endpoint to the config [\#27](https://github.com/rero/ng-core/pull/27) ([jma](https://github.com/jma))
- api: get $ref endpoint [\#26](https://github.com/rero/ng-core/pull/26) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v0.0.9](https://github.com/rero/ng-core/tree/v0.0.9) (2019-10-18)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.7...v0.0.9)

**Merged pull requests:**

- translate: add translate service and date translate pipe [\#25](https://github.com/rero/ng-core/pull/25) ([Garfield-fr](https://github.com/Garfield-fr))
- translate: add translation mechanism [\#24](https://github.com/rero/ng-core/pull/24) ([Garfield-fr](https://github.com/Garfield-fr))
- translate: add some elements for translation functionality [\#22](https://github.com/rero/ng-core/pull/22) ([Garfield-fr](https://github.com/Garfield-fr))
- records: implement record delete decision [\#21](https://github.com/rero/ng-core/pull/21) ([sebastiendeleze](https://github.com/sebastiendeleze))
- many: backport some usefull functions [\#20](https://github.com/rero/ng-core/pull/20) ([jma](https://github.com/jma))
- search: fix total counters [\#19](https://github.com/rero/ng-core/pull/19) ([sebastiendeleze](https://github.com/sebastiendeleze))

## [v0.0.7](https://github.com/rero/ng-core/tree/v0.0.7) (2019-10-11)

[Full Changelog](https://github.com/rero/ng-core/compare/v0.0.6...v0.0.7)

**Merged pull requests:**

- routing: URL matcher example [\#18](https://github.com/rero/ng-core/pull/18) ([sebastiendeleze](https://github.com/sebastiendeleze))
- utils: Add function extractIdOnRef [\#11](https://github.com/rero/ng-core/pull/11) ([Garfield-fr](https://github.com/Garfield-fr))

## [v0.0.6](https://github.com/rero/ng-core/tree/v0.0.6) (2019-10-10)

[Full Changelog](https://github.com/rero/ng-core/compare/945f059791c7736c805c271d88e361ee445051ae...v0.0.6)

**Fixed bugs:**

- \_settings entry in aggregations filters [\#8](https://github.com/rero/ng-core/issues/8)

**Closed issues:**

- Improve configuration injection [\#5](https://github.com/rero/ng-core/issues/5)

**Merged pull requests:**

- project: publish new version [\#17](https://github.com/rero/ng-core/pull/17) ([sebastiendeleze](https://github.com/sebastiendeleze))
- project: add commit message template [\#15](https://github.com/rero/ng-core/pull/15) ([sebastiendeleze](https://github.com/sebastiendeleze))
- widget: Alert component removal [\#14](https://github.com/rero/ng-core/pull/14) ([jma](https://github.com/jma))
- routing: record routing [\#13](https://github.com/rero/ng-core/pull/13) ([sebastiendeleze](https://github.com/sebastiendeleze))
- tests: fix tests [\#12](https://github.com/rero/ng-core/pull/12) ([sebastiendeleze](https://github.com/sebastiendeleze))
- widget: menu widget [\#10](https://github.com/rero/ng-core/pull/10) ([jma](https://github.com/jma))
- search: Aggregation filters issue [\#9](https://github.com/rero/ng-core/pull/9) ([sebastiendeleze](https://github.com/sebastiendeleze))


\* *This Changelog was automatically generated by [github_changelog_generator](https://github.com/github-changelog-generator/github-changelog-generator)*
