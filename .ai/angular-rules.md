<!--
SPDX-FileCopyrightText: Fondation RERO+
SPDX-License-Identifier: AGPL-3.0-or-later
-->

# Angular Rules

Framework version: Angular 22

## Core rules

- Use standalone components only. Standalone is the default since
  Angular 19 — do not set `standalone: true` explicitly, and never set
  `standalone: false`.
- Do not introduce NgModules.
- Prefer Angular Signals for local state.
- Avoid RxJS when Signals are sufficient.
- Use strict TypeScript typing.

## Component design

- Components must remain small and focused on UI.
- Business logic should not live inside components.
- Move reusable logic to services or pure functions.

## Change detection

- OnPush is the default change detection strategy since Angular 22.
  Do not set `changeDetection: ChangeDetectionStrategy.OnPush` explicitly
  on `@Component`.

## Templates

- Translate with the Transloco pipe, `{{ 'Key' | transloco }}` or
  `[label]="'Key' | transloco"` (import `TranslocoPipe`), and in code with
  `TranslocoService.translate()` or `selectTranslate()`.
- `translate()` is not reactive: a `computed()` or `effect()` that
  translates reads `CoreLocaleService.lang()`, the language once its
  translations are loaded. Never react to `langChanges$` alone, it emits
  before the loading.
- Mark a key translated at runtime only (a default input value, a key in a
  constant) for the extraction with the `_()` marker of ng-core,
  `input(_('Key'))`, imported from `@rero/ng-core` (or the relative path
  inside the main entry). Not with `marker()` of the keys manager, which
  would make it a runtime dependency: the extraction script imports it in
  its copy of the sources only.
- Mark an `ngModel` that only drives a control of the component itself with
  `[ngModelOptions]="{ standalone: true }"` (e.g. inside a Formly field type
  or a search filter): Angular 22 warns when an `ngModel` sits in a parent
  form it cannot register with.

## Dependency injection

- Avoid unnecessary services.
- Prefer simple utility functions when Angular DI is not needed.
- Use `@Service()` instead of `@Injectable({ providedIn: 'root' })` for
  root-provided, tree-shakable services (available since Angular 22).
- Use `@Service({ autoProvided: false })` instead of a bare `@Injectable()`
  for services that must be registered explicitly in a `providers` array
  (e.g. route guards, translation loaders provided via a factory).

## State management

State management rules:

1. Local component state → Angular Signals
2. Application state → NgRx Signal Store

Use:

- @ngrx/signals
- signalStore
- withState
- withMethods
- withComputed
- signalStoreFeature

Do not use:

- NgRx Store (createReducer, createEffect)
- BehaviorSubject stores
- custom RxJS state services

## Code quality

- Avoid the use of `any`.
- Prefer explicit types.
- Keep functions small and testable.
- All code comments must be written in English.

## Zoneless mode

This project runs without Zone.js.

Rules:

- Do not rely on zone-based change detection.
- Prefer Angular Signals to trigger updates.
- Avoid patterns requiring `NgZone`.
- Do not introduce `zone.js` dependencies.
