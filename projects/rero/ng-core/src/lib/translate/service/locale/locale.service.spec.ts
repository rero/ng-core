// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { getLocaleId } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import { TestBed } from '@angular/core/testing';
import { Translation, TranslocoLoader, TranslocoService } from '@jsverse/transloco';
import { fr } from '@openng/optimus-ui-locale/js/fr.js';
import { Optimus } from '@openng/optimus-ui/config';
import { Settings } from 'luxon';
import { Observable, of, Subject } from 'rxjs';

import { CoreConfigService } from '../../../core/service/core-config/core-config.service';
import { provideCoreTransloco, withTranslations } from '../../translate.provider';
import { CoreLocaleService } from './locale.service';

describe('CoreLocaleService', () => {
  let responses: Record<string, Subject<Translation>>;
  let loaded: Record<string, Translation>;

  // Answers on demand, then from its cache (the fallback language is loaded with each language).
  class DeferredLoader implements TranslocoLoader {
    getTranslation(lang: string): Observable<Translation> {
      if (loaded[lang]) {
        return of(loaded[lang]);
      }
      responses[lang] = new Subject<Translation>();
      return responses[lang];
    }
  }

  function respond(lang: string): void {
    loaded[lang] = { key: lang };
    responses[lang].next(loaded[lang]);
    responses[lang].complete();
  }

  let transloco: TranslocoService;
  let optimus: Optimus;

  beforeEach(() => {
    responses = {};
    loaded = {};
    TestBed.configureTestingModule({
      providers: [
        Optimus,
        { provide: CoreConfigService, useValue: { defaultLanguage: 'en' } },
        provideCoreTransloco(),
        ...withTranslations({
          availableLangs: ['en', 'fr'],
          loader: DeferredLoader,
          locales: { fr: { angular: localeFr, optimusUI: fr } },
        }).providers,
      ],
    });
    transloco = TestBed.inject(TranslocoService);
    optimus = TestBed.inject(Optimus);
    TestBed.inject(CoreLocaleService);
    respond('en');
  });

  it('should set the locale of the default language', () => {
    expect(Settings.defaultLocale).toBe('en');
    expect(optimus.translation.today).toBe('Today');
  });

  it('should set the locale once the translations are loaded', () => {
    transloco.setActiveLang('fr');
    expect(Settings.defaultLocale).toBe('en');

    respond('fr');
    expect(Settings.defaultLocale).toBe('fr');
    expect(getLocaleId('fr')).toBe('fr');
    expect(optimus.translation.today).toBe(fr.today);
  });

  it('should set the locale again when going back to a loaded language', () => {
    transloco.setActiveLang('fr');
    respond('fr');
    transloco.setActiveLang('en');
    expect(Settings.defaultLocale).toBe('en');
    expect(optimus.translation.today).toBe('Today');
  });

  it('should only set Luxon for a language without locale data', () => {
    const apply = vi.spyOn(optimus, 'setTranslation');
    TestBed.inject(CoreLocaleService).apply('rm');
    expect(Settings.defaultLocale).toBe('rm');
    expect(apply).not.toHaveBeenCalled();
  });
});
