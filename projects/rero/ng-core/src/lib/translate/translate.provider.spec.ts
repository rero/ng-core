// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  TRANSLOCO_CONFIG,
  TRANSLOCO_LOADER,
  TranslocoLoader,
  TranslocoPipe,
  TranslocoService,
} from '@jsverse/transloco';
import { filter, of } from 'rxjs';

import { provideCore } from '../core/core.provider';
import { CoreConfigService } from '../core/service/core-config/core-config.service';
import { CoreTranslateLoader } from './loader/translate-loader';
import { CORE_LOCALE_DATA, CORE_LOCALES } from './service/locale/locale.service';
import { withTranslations } from './translate.provider';

@Component({
  selector: 'ng-core-test-host',
  imports: [TranslocoPipe],
  template: `<p id="dot">{{ 'Record created.' | transloco }}</p>
    <p id="params">{{ '{{ total }} results' | transloco: { total: 3 } }}</p>
    <p id="fallback">{{ 'Only in english' | transloco }}</p>
    <p id="missing">{{ 'Unknown key' | transloco }}</p>`,
})
class HostComponent {}

describe('provideCoreTransloco', () => {
  let http: HttpTestingController;
  let transloco: TranslocoService;

  // provideCore() loads the default language at startup: answer its requests.
  async function configure(
    features: Parameters<typeof provideCore> = [],
    api: object = {},
    assets: object | null = {},
  ): Promise<void> {
    TestBed.configureTestingModule({
      providers: [
        provideCore(...features),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: CoreConfigService,
          useValue: {
            defaultLanguage: 'en',
            translationsURLs: ['/api/translations/${lang}.json', '/assets/i18n/${lang}.json'],
            translationsVersion: '',
          },
        },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    transloco = TestBed.inject(TranslocoService);
    await flush('en', api, assets);
  }

  // The bundled translations are imported first: the requests are sent afterwards.
  async function flush(lang: string, api: object, assets: object | null): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve));
    http.expectOne(`/api/translations/${lang}.json`).flush(api);
    const request = http.expectOne(`/assets/i18n/${lang}.json`);
    if (assets) {
      request.flush(assets);
    } else {
      request.flush('', { status: 404, statusText: 'Not Found' });
    }
  }

  afterEach(() => http.verify());

  it('should configure Transloco from CoreConfigService', async () => {
    await configure();
    const config = TestBed.inject(TRANSLOCO_CONFIG);
    expect(config.defaultLang).toBe('en');
    expect(config.fallbackLang).toBe('en');
    expect(config.availableLangs).toEqual(['en']);
    expect(config.reRenderOnLangChange).toBe(true);
    expect(config.missingHandler).toEqual(
      expect.objectContaining({ useFallbackTranslation: true, logMissingKey: false }),
    );
    expect(TestBed.inject(TRANSLOCO_LOADER)).toBeInstanceOf(CoreTranslateLoader);
    expect(TestBed.inject(CORE_LOCALE_DATA)).toBe(CORE_LOCALES);
  });

  it('should apply the options of withTranslations()', async () => {
    class AppLoader implements TranslocoLoader {
      getTranslation() {
        return of({});
      }
    }
    const locales = { fr: CORE_LOCALES['en'] };
    TestBed.configureTestingModule({
      providers: [
        provideCore(withTranslations({ availableLangs: ['en', 'fr'], loader: AppLoader, locales })),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpTestingController);
    expect(TestBed.inject(TRANSLOCO_CONFIG).availableLangs).toEqual(['en', 'fr']);
    expect(TestBed.inject(TRANSLOCO_LOADER)).toBeInstanceOf(AppLoader);
    expect(Object.keys(TestBed.inject(CORE_LOCALE_DATA))).toEqual(['en', 'fr']);
  });

  it('should merge the bundled and remote translations, despite a failing URL', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => undefined);
    await configure([], { backend: 'Backend' }, null);
    expect(transloco.translate('backend')).toBe('Backend');
    // Bundled in the lib (en.json).
    expect(transloco.translate('Record created.')).not.toBe('');
  });

  it('should render keys with dots, parameters, fallback and missing keys', async () => {
    await configure([withTranslations({ availableLangs: ['en', 'fr'] })], {
      'Record created.': 'Record created.',
      '{{ total }} results': '{{ total }} results',
      'Only in english': 'EN',
    });
    const fixture = TestBed.createComponent(HostComponent);
    const text = (id: string) => (fixture.nativeElement as HTMLElement).querySelector(`#${id}`)?.textContent?.trim();

    transloco.setActiveLang('fr');
    await flush(
      'fr',
      { 'Record created.': 'Enregistrement créé.', '{{ total }} results': '{{ total }} résultats' },
      {},
    );
    await fixture.whenStable();

    expect(text('dot')).toBe('Enregistrement créé.');
    expect(text('params')).toBe('3 résultats');
    expect(text('fallback')).toBe('EN');
    expect(text('missing')).toBe('Unknown key');
  });

  it('should emit langChanges$ before the translations are loaded, and the fallback after', async () => {
    // The fallback language, loaded with each language, is then cached by the loader.
    await configure([withTranslations({ availableLangs: ['en', 'fr'] })]);
    const order: string[] = [];
    transloco.langChanges$.subscribe((lang) => order.push(`lang:${lang}`));
    transloco.events$
      .pipe(filter((event) => event.type === 'translationLoadSuccess'))
      .subscribe((event) => order.push(`loaded:${event.payload.langName}`));

    // setActiveLang() loads nothing by itself: CoreLocaleService, started by provideCore(), loads it.
    transloco.setActiveLang('fr');
    expect(order).toEqual(['lang:en', 'lang:fr']);
    await flush('fr', {}, {});

    // The fallback language emits its event too: the locale cannot follow these events.
    expect(order).toEqual(['lang:en', 'lang:fr', 'loaded:fr', 'loaded:en']);
  });
});
