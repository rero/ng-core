// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later

import { Component, DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, TitleStrategy } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';

import { provideCoreTranslateTesting } from '../../../translate/testing/translate-testing';
import { CoreConfigService } from '../core-config/core-config.service';
import { PageTitleStrategy } from './page-title-strategy';

@Component({ template: '' })
export class TestComponent {}

describe('PageTitleStrategy', () => {
  let translate: TranslocoService;
  let config: CoreConfigService;
  let router: Router;
  let document: Document;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: TitleStrategy, useClass: PageTitleStrategy },
        CoreConfigService,
        provideCoreTranslateTesting(
          { fr: { doc: 'Documents' }, de: { doc: 'Dokumente' }, en: { doc: 'Documents EN' } },
          'fr',
        ),
      ],
    });
    translate = TestBed.inject(TranslocoService);
    config = TestBed.inject(CoreConfigService);
    router = TestBed.inject(Router);
    router.config = [
      {
        path: 'home',
        component: TestComponent,
        title: 'doc',
      },
    ];
    document = TestBed.inject(DOCUMENT);
  });

  it('should have a dash as the window title with the Prefix', async () => {
    config.projectTitle = undefined;
    delete router.config[0].title;
    await router.navigate(['/home']);
    expect(document.title).toBe('-');
  });

  it('should display the project name only', async () => {
    config.projectTitle = 'admin';
    delete router.config[0].title;
    await router.navigate(['/home']);
    expect(document.title).toBe('admin');
  });

  it('should have the translated window title without the Prefix', async () => {
    config.projectTitle = undefined;
    await router.navigate(['/home']);
    expect(document.title).toBe('Documents');
  });

  it('should have the translated window title with the Prefix', async () => {
    config.projectTitle = 'Website';
    await router.navigate(['/home']);
    expect(document.title).toBe('Documents | Website');
  });

  it('should not update the title on language change before any navigation', () => {
    const initialTitle = document.title;
    translate.setActiveLang('fr');
    expect(document.title).toBe(initialTitle);
  });

  it('should retranslate the title on language change', async () => {
    config.projectTitle = 'Website';
    await router.navigate(['/home']);
    expect(document.title).toBe('Documents | Website');

    translate.setActiveLang('de');
    expect(document.title).toBe('Dokumente | Website');
  });

  it('should retranslate the title on multiple language changes', async () => {
    config.projectTitle = undefined;
    await router.navigate(['/home']);

    translate.setActiveLang('de');
    expect(document.title).toBe('Dokumente');

    translate.setActiveLang('en');
    expect(document.title).toBe('Documents EN');

    translate.setActiveLang('fr');
    expect(document.title).toBe('Documents');
  });
});
