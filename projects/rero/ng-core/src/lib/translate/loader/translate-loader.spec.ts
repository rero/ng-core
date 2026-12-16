// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

import { ALLOW_HTTP_CACHE } from '../../core/interceptor/no-cache.interceptor';
import { CoreConfigService } from '../../core/service/core-config/core-config.service';
import { CoreTranslateLoader, versionedUrl } from './translate-loader';

describe('CoreTranslateLoader', () => {
  let http: HttpTestingController;
  let loader: CoreTranslateLoader;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        CoreTranslateLoader,
        {
          provide: CoreConfigService,
          useValue: { translationsURLs: ['/assets/i18n/${lang}.json'], translationsVersion: '' },
        },
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpTestingController);
    loader = TestBed.inject(CoreTranslateLoader);
  });

  afterEach(() => http.verify());

  // The bundled translations are imported first: the request is sent afterwards.
  async function load(lang: string, remote: object): Promise<Record<string, string>> {
    const translation = firstValueFrom(loader.getTranslation(lang));
    await new Promise((resolve) => setTimeout(resolve));
    http.expectOne(`/assets/i18n/${lang}.json`).flush(remote);
    return translation;
  }

  it('should merge the bundled and remote translations', async () => {
    const translation = await load('en', { TEST: 'This is a test' });
    expect(translation['TEST']).toBe('This is a test');
    // Bundled in the lib (en.json).
    expect(translation['Record created.']).toBe('Record created.');
  });

  it('should override the bundled translations with the remote ones', async () => {
    const translation = await load('en', { 'Record created.': 'Created' });
    expect(translation['Record created.']).toBe('Created');
  });

  it('should load a language without bundled translations', async () => {
    const translation = await load('fr', { search: 'Recherche avancée' });
    expect(translation).toEqual({ search: 'Recherche avancée' });
  });

  it('should keep the translations of a failing URL out', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const translation = firstValueFrom(loader.getTranslation('fr'));
    await new Promise((resolve) => setTimeout(resolve));
    http.expectOne('/assets/i18n/fr.json').flush('', { status: 404, statusText: 'Not Found' });
    expect(await translation).toEqual({});
  });

  it('should load a language only once', async () => {
    await load('fr', { search: 'Recherche' });
    expect(await firstValueFrom(loader.getTranslation('fr'))).toEqual({ search: 'Recherche' });
  });
});

describe('versionedUrl', () => {
  it('should append the version as query parameter', () => {
    expect(versionedUrl('/assets/i18n/fr.json', '1.2.0')).toBe('/assets/i18n/fr.json?v=1.2.0');
  });

  it('should keep existing query parameters', () => {
    expect(versionedUrl('/assets/i18n/fr.json?a=b', '1.2.0')).toBe('/assets/i18n/fr.json?a=b&v=1.2.0');
  });

  it('should return the URL unchanged without version', () => {
    expect(versionedUrl('/assets/i18n/fr.json', '')).toBe('/assets/i18n/fr.json');
  });
});

describe('CoreTranslateLoader with versioned URLs', () => {
  let http: HttpTestingController;

  const setup = (translationsVersion: string) => {
    TestBed.configureTestingModule({
      providers: [
        CoreTranslateLoader,
        {
          provide: CoreConfigService,
          useValue: {
            translationsURLs: [{ url: '/assets/i18n/${lang}.json', versioned: true }, '/api/translations/${lang}.json'],
            translationsVersion,
          },
        },
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpTestingController);
    const loader = TestBed.inject(CoreTranslateLoader);
    (loader as any).coreTranslationLoaders = {};
    return loader;
  };

  afterEach(() => http.verify());

  it('should version and allow the cache for static files only', () => {
    setup('1.2.0').getTranslation('fr').subscribe();

    const staticReq = http.expectOne('/assets/i18n/fr.json?v=1.2.0');
    expect(staticReq.request.context.get(ALLOW_HTTP_CACHE)).toBe(true);
    const apiReq = http.expectOne('/api/translations/fr.json');
    expect(apiReq.request.context.get(ALLOW_HTTP_CACHE)).toBe(false);
    staticReq.flush({});
    apiReq.flush({});
  });

  it('should not allow the cache without version', () => {
    setup('').getTranslation('fr').subscribe();

    const staticReq = http.expectOne('/assets/i18n/fr.json');
    expect(staticReq.request.context.get(ALLOW_HTTP_CACHE)).toBe(false);
    staticReq.flush({});
    http.expectOne('/api/translations/fr.json').flush({});
  });
});
