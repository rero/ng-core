// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { registerLocaleData } from '@angular/common';
import localeEn from '@angular/common/locales/en-GB';
import { inject, InjectionToken, Service, Signal, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslocoService } from '@jsverse/transloco';
import { en } from '@openng/optimus-ui-locale/js/en.js';
import { Translation } from '@openng/optimus-ui/api';
import { Optimus } from '@openng/optimus-ui/config';
import { Settings } from 'luxon';
import { catchError, distinctUntilChanged, EMPTY, map, switchMap } from 'rxjs';

export type Locales = Record<
  string,
  {
    angular: unknown;
    optimusUI: Translation;
  }
>;

// Only 'en' is bundled in the lib. Angular locale data and Optimus UI translations cannot be
// loaded via HTTP: they are compiled JS modules that must be statically imported and registered
// via registerLocaleData(). Consuming apps add their languages with withTranslations({ locales }).
export const CORE_LOCALES: Locales = {
  en: { angular: localeEn, optimusUI: en },
};

/**
 * Locale data of the languages of the application, by language code.
 */
export const CORE_LOCALE_DATA = new InjectionToken<Locales>('CORE_LOCALE_DATA', {
  factory: () => CORE_LOCALES,
});

/**
 * Keep Luxon, the Angular locale data and Optimus UI in the active language of Transloco.
 *
 * The locale changes once the translations of the language are loaded, as the
 * labels do: `langChanges$` alone emits before the loading.
 *
 * Read `lang()` in a computed() that translates or formats with the locale:
 * `TranslocoService.translate()` alone is not reactive.
 */
@Service()
export class CoreLocaleService {
  private readonly transloco = inject(TranslocoService);
  private readonly optimusUI = inject(Optimus);
  private readonly locales = inject(CORE_LOCALE_DATA);
  private readonly _lang = signal(this.transloco.getActiveLang());

  /** The active language, once its translations and locale data are loaded. */
  readonly lang: Signal<string> = this._lang.asReadonly();

  constructor() {
    this.transloco.langChanges$
      .pipe(
        // langChanges$ also emits when translations are merged into the active language.
        distinctUntilChanged(),
        switchMap((lang) =>
          this.transloco.load(lang).pipe(
            map(() => lang),
            // A language that fails to load must not stop the synchronization.
            catchError(() => EMPTY),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe((lang) => this.apply(lang));
  }

  /**
   * Set the locale of Luxon, Angular and Optimus UI.
   * @param lang - language code.
   */
  apply(lang: string): void {
    Settings.defaultLocale = lang;
    const locale = this.locales[lang];
    if (locale) {
      registerLocaleData(locale.angular, lang);
      this.optimusUI.setTranslation(locale.optimusUI);
    }
    this._lang.set(lang);
  }
}
