// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { EnvironmentProviders, inject, makeEnvironmentProviders, provideEnvironmentInitializer } from '@angular/core';
import { provideTransloco, Translation, TranslocoLoader, TranslocoService } from '@jsverse/transloco';
import { Observable, of } from 'rxjs';

/**
 * Transloco for the specs: synchronous translations, no HTTP request.
 *
 * The translations are loaded beforehand, so translate() and setActiveLang()
 * work at once, without a subscriber to load the language.
 *
 * @param translations - translations by language; a missing key renders as itself.
 * @param lang - the active language.
 */
export function provideCoreTranslateTesting(
  translations: Record<string, Translation> = {},
  lang = 'en',
): EnvironmentProviders {
  class TestingLoader implements TranslocoLoader {
    getTranslation(language: string): Observable<Translation> {
      return of(translations[language] ?? {});
    }
  }
  return makeEnvironmentProviders([
    provideTransloco({
      config: {
        availableLangs: [...new Set([lang, ...Object.keys(translations)])],
        defaultLang: lang,
        reRenderOnLangChange: true,
        missingHandler: { logMissingKey: false },
        prodMode: true,
      },
      loader: TestingLoader,
    }),
    provideEnvironmentInitializer(() => {
      const transloco = inject(TranslocoService);
      for (const [language, translation] of Object.entries(translations)) {
        transloco.setTranslation(translation, language, { emitChange: false });
      }
    }),
  ]);
}
