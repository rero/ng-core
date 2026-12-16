// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import {
  EnvironmentProviders,
  inject,
  InjectionToken,
  isDevMode,
  makeEnvironmentProviders,
  Provider,
  Type,
} from '@angular/core';
import {
  provideTransloco,
  TRANSLOCO_CONFIG,
  TRANSLOCO_LOADER,
  translocoConfig,
  TranslocoLoader,
} from '@jsverse/transloco';

import type { CoreFeature } from '../core/core.provider';
import { CoreConfigService } from '../core/service/core-config/core-config.service';
import { CoreTranslateLoader } from './loader/translate-loader';
import { CORE_LOCALE_DATA, CORE_LOCALES, Locales } from './service/locale/locale.service';

/**
 * Options of withTranslations().
 */
export interface CoreTranslationsOptions {
  /** Languages of the application; the default language of CoreConfigService by default. */
  availableLangs?: string[];
  /** Loader of the translations, usually a subclass of CoreTranslateLoader adding languages. */
  loader?: Type<TranslocoLoader>;
  /** Angular locale data and Optimus UI translations, added to CORE_LOCALES. */
  locales?: Locales;
}

const CORE_AVAILABLE_LANGS = new InjectionToken<string[]>('CORE_AVAILABLE_LANGS');

/**
 * Transloco with the configuration of ng-core, registered by provideCore().
 *
 * The configuration is read from CoreConfigService when Transloco is first
 * injected, so the application can provide its own CoreConfigService.
 */
export function provideCoreTransloco(): EnvironmentProviders {
  return makeEnvironmentProviders([
    // The configuration is replaced by the factory below.
    provideTransloco({ config: {}, loader: CoreTranslateLoader }),
    {
      provide: TRANSLOCO_CONFIG,
      useFactory: () => {
        const { defaultLanguage } = inject(CoreConfigService);
        return translocoConfig({
          availableLangs: inject(CORE_AVAILABLE_LANGS, { optional: true }) ?? [defaultLanguage],
          defaultLang: defaultLanguage,
          fallbackLang: defaultLanguage,
          reRenderOnLangChange: true,
          missingHandler: { useFallbackTranslation: true, logMissingKey: false },
          prodMode: !isDevMode(),
        });
      },
    },
  ]);
}

/**
 * Configure the translations of the application: its languages, its loader
 * and the locale data of its languages.
 *
 * @example
 * provideCore(withTranslations({ availableLangs: ['en', 'fr'], loader: AppTranslateLoader, locales }))
 */
export function withTranslations(options: CoreTranslationsOptions): CoreFeature {
  const providers: Provider[] = [{ provide: CORE_LOCALE_DATA, useValue: { ...CORE_LOCALES, ...options.locales } }];
  if (options.availableLangs) {
    providers.push({ provide: CORE_AVAILABLE_LANGS, useValue: options.availableLangs });
  }
  if (options.loader) {
    providers.push({ provide: TRANSLOCO_LOADER, useClass: options.loader });
  }
  return { kind: 'translations', providers };
}
