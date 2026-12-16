// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TranslocoPipe } from '@jsverse/transloco';

import { provideCoreTranslateTesting } from './translate-testing';

@Component({
  selector: 'ng-core-test-host',
  imports: [TranslocoPipe],
  template: `<p>{{ 'Search' | transloco }} {{ 'Unknown' | transloco }}</p>`,
})
class HostComponent {}

describe('provideCoreTranslateTesting', () => {
  it('should render the translations without HTTP request', async () => {
    TestBed.configureTestingModule({
      providers: [provideCoreTranslateTesting({ fr: { Search: 'Rechercher' } }, 'fr')],
    });
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent?.trim()).toBe('Rechercher Unknown');
  });

  it('should render the keys without translations', async () => {
    TestBed.configureTestingModule({ providers: [provideCoreTranslateTesting()] });
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent?.trim()).toBe('Search Unknown');
  });
});
