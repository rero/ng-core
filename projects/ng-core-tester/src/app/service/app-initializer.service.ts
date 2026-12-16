// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { inject, Service } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { from, Observable, switchMap, tap } from 'rxjs';

import { AppTranslateLanguageService } from './app-translate-language.service';
import { AppUserService } from './app-user.service';

@Service()
export class AppInitializerService {
  private transloco = inject(TranslocoService);
  private userService = inject(AppUserService);
  private translateLanguageService = inject(AppTranslateLanguageService);

  initialize(): Observable<unknown> {
    return this.userService.getUserInfo().pipe(
      switchMap((userInfo) => {
        const availableLanguages = userInfo.settings.availableLanguages.map((l) => l.code);
        this.transloco.setAvailableLangs(availableLanguages);

        return from(this.translateLanguageService.initialize()).pipe(
          switchMap(() => {
            const preferred = userInfo.settings.language;
            const browserLang = navigator.language.split('-')[0];
            const lang = availableLanguages.includes(preferred)
              ? preferred
              : availableLanguages.includes(browserLang)
                ? browserLang
                : (availableLanguages[0] ?? 'en');

            // setActiveLang() returns nothing: load the translations first.
            return this.transloco.load(lang).pipe(tap(() => this.transloco.setActiveLang(lang)));
          }),
        );
      }),
    );
  }
}
