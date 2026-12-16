// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { inject, Pipe, PipeTransform } from '@angular/core';

import { CoreLocaleService } from '../../service/locale/locale.service';
import { TranslateLanguageService } from '../../service/translate-language/translate-language.service';

@Pipe({
  name: 'translateLanguage',
  pure: false,
})
export class TranslateLanguagePipe implements PipeTransform {
  protected translateLanguage: TranslateLanguageService = inject(TranslateLanguageService);
  private localeService = inject(CoreLocaleService);

  /**
   * transform language code to human language
   * @param langCode - ISO 639-2 (3 characters)
   * @param language - ISO 639-1 (2 characters)
   */
  transform(langCode: string, language?: string): string {
    // pure: false already re-evaluates transform() on every change detection
    // cycle; reading these signals here is enough to pick up language changes,
    // no manual markForCheck() needed.
    this.localeService.lang();
    this.translateLanguage.languagesVersion();
    return this.translateLanguage.translate(langCode, language);
  }
}
