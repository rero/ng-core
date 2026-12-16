// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { DatePipe } from '@angular/common';
import { inject, Pipe, PipeTransform } from '@angular/core';

import { CoreLocaleService } from '../../service/locale/locale.service';

@Pipe({
  name: 'dateTranslate',
  pure: false,
})
export class DateTranslatePipe extends DatePipe implements PipeTransform {
  protected localeService = inject(CoreLocaleService);

  transform(value: Date | string | number, format?: string, timezone?: string, locale?: string): string | null;
  transform(value: null | undefined, format?: string, timezone?: string, locale?: string): null;
  transform(
    value: Date | string | number | null | undefined,
    format?: string,
    timezone?: string,
    locale?: string,
  ): string | null {
    if (!locale) {
      // The language whose locale data is registered.
      locale = this.localeService.lang();
    }

    if (locale === 'en') {
      locale = `${locale}-GB`;
    }

    return super.transform(value, format, timezone, locale);
  }
}
