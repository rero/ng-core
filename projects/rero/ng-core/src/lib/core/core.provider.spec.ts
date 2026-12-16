// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { DefaultTitleStrategy, TitleStrategy } from '@angular/router';
import { ConfirmationService, MessageService } from '@openng/optimus-ui/api';
import { DialogService } from '@openng/optimus-ui/dynamicdialog';

import { CoreFeature, NG_CORE_PROVIDED, provideCore, withDialogs, withPageTitle } from './core.provider';
import { CoreConfigService } from './service/core-config/core-config.service';
import { PageTitleStrategy } from './service/page-title-strategy/page-title-strategy';

describe('provideCore', () => {
  function configure(...features: CoreFeature[]): void {
    TestBed.configureTestingModule({
      providers: [
        provideCore(...features),
        provideHttpClient(),
        provideHttpClientTesting(),
        // Without translation URL, the default language loads without request.
        { provide: CoreConfigService, useValue: { defaultLanguage: 'en', translationsURLs: [] } },
      ],
    });
  }

  it('should provide the core only', () => {
    configure();
    expect(TestBed.inject(NG_CORE_PROVIDED)).toBe(true);
    expect(TestBed.inject(ConfirmationService)).toBeInstanceOf(ConfirmationService);
    expect(TestBed.inject(MessageService)).toBeInstanceOf(MessageService);
    expect(TestBed.inject(DialogService, null)).toBeNull();
    expect(TestBed.inject(TitleStrategy)).toBeInstanceOf(DefaultTitleStrategy);
  });

  it('should provide the dialog service with withDialogs()', () => {
    configure(withDialogs());
    expect(TestBed.inject(DialogService)).toBeInstanceOf(DialogService);
  });

  it('should set the page title strategy with withPageTitle()', () => {
    configure(withPageTitle());
    expect(TestBed.inject(TitleStrategy)).toBeInstanceOf(PageTitleStrategy);
  });
});
