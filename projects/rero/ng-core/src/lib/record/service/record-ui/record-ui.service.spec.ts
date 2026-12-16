// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { Location } from '@angular/common';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { provideLocationMocks } from '@angular/common/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { ConfirmationService, MessageService } from '@openng/optimus-ui/api';
import { provideCoreTranslateTesting } from '@rero/ng-core';
import { of } from 'rxjs';

import { RecordData } from '../../../model/record.interface';
import { RecordType } from '../../model';
import { RecordUiService } from './record-ui.service';

@Component({ template: '' })
class PageComponent {}

describe('RecordUiService', () => {
  let service: RecordUiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ConfirmationService,
        MessageService,
        provideHttpClient(withInterceptorsFromDi()),
        provideLocationMocks(),
        provideRouter([
          { path: ':type', component: PageComponent },
          { path: ':type/detail/:pid', component: PageComponent },
          { path: ':type/edit/:pid', component: PageComponent },
          { path: ':type/new', component: PageComponent },
        ]),
        provideCoreTranslateTesting(),
      ],
    });
    service = TestBed.inject(RecordUiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return the default delete message', () => {
    expect(service.deleteMessage('1')[0]).toEqual('Do you really want to delete this record?');
  });

  it('Should return the default delete message with a defined type, but no message configuration', () => {
    expect(service.deleteMessage('1', { key: 'holdings' } as any)[0]).toEqual(
      'Do you really want to delete this record?',
    );
  });

  it('should return the custom delete message', () => {
    const messagesType = ['foo', 'bar'];
    expect(
      service.deleteMessage('1', {
        key: 'holdings',
        deleteMessage: () => {
          return messagesType;
        },
      } as any),
    ).toEqual(messagesType);
  });

  /** Open the pages: they all are in the browser history, the last one being the current page. */
  async function openPages(urls: string[]): Promise<void> {
    for (const url of urls) {
      await TestBed.inject(Router).navigateByUrl(url);
    }
    const entries = urls.map((url, index) => ({ index, url: window.location.origin + url }) as NavigationHistoryEntry);
    vi.spyOn(window.navigation, 'entries').mockReturnValue(entries);
    vi.spyOn(window.navigation, 'currentEntry', 'get').mockReturnValue(entries.at(-1)!);
  }

  /** Run an action leaving the current page: returns 'back', the URL replacing the page, or null. */
  function leave(action: () => void): string | null {
    const navigateByUrl = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    const back = vi.spyOn(TestBed.inject(Location), 'back');
    action();
    if (back.mock.calls.length > 0) {
      return 'back';
    }
    const [url, extras] = navigateByUrl.mock.calls[0] ?? [];
    if (url) {
      expect(extras).toEqual({ replaceUrl: true });
    }
    return url?.toString() ?? null;
  }

  afterEach(() => vi.restoreAllMocks());

  describe('leavePage', () => {
    const leaveForList = () => leave(() => service.leavePage(TestBed.inject(Router).parseUrl('/docs')));

    it('should go back to the previous page with its search', async () => {
      await openPages(['/docs?q=foo', '/docs/detail/1']);
      expect(leaveForList()).toBe('back');
    });

    it('should replace a page opened from a link', async () => {
      await openPages(['/docs/detail/1']);
      expect(leaveForList()).toBe('/docs');
    });

    it('should replace the page without the Navigation API', async () => {
      await openPages(['/docs', '/docs/detail/1']);
      vi.spyOn(window, 'navigation', 'get').mockReturnValue(undefined as unknown as Navigation);
      expect(leaveForList()).toBe('/docs');
    });
  });

  describe('redirectAfterSave', () => {
    const items = { key: 'items', redirectUrl: () => of('/docs/detail/5') };
    const itemsWithoutRedirect = { key: 'items', redirectUrl: () => of(null as unknown as string) };
    const itemsToSearch = { key: 'items', redirectUrl: () => of('/docs?q=new') };

    /** Open the pages, then save in the last one (the editor). */
    async function save(action: string, config: Partial<RecordType> | null, urls: string[]): Promise<string | null> {
      await openPages(urls);
      const record = { id: '1', metadata: {} } as RecordData;
      const route = TestBed.inject(Router).routerState.root.firstChild!;
      return leave(() => service.redirectAfterSave('1', record, config, action, route));
    }

    it.each([
      ['show the detail after an update', 'update', null, ['/docs', '/docs/edit/1'], '/docs/detail/1'],
      [
        'show the redirect URL after an update',
        'update',
        items,
        ['/items/detail/1', '/items/edit/1'],
        '/docs/detail/5',
      ],
      ['go back to the detail if edited from it', 'update', null, ['/docs/detail/1', '/docs/edit/1'], 'back'],
      ['go back to the detail whatever its tab', 'update', null, ['/docs/detail/1?tab=x', '/docs/edit/1'], 'back'],
      ['show the detail after a creation', 'create', null, ['/docs', '/docs/new'], '/docs/detail/1'],
      ['show the redirect URL after a creation', 'create', items, ['/items', '/items/new'], '/docs/detail/5'],
      ['go back to the redirect URL if created from it', 'create', items, ['/docs/detail/5', '/items/new'], 'back'],
      ['go back to the redirect URL with its query', 'create', itemsToSearch, ['/docs?q=new', '/items/new'], 'back'],
      [
        'show the redirect URL with another query',
        'create',
        itemsToSearch,
        ['/docs?q=old', '/items/new'],
        '/docs?q=new',
      ],
      ['not navigate when the redirect URL is null', 'create', itemsWithoutRedirect, ['/items', '/items/new'], null],
    ])('should %s', async (_, action, config, urls, expected) => {
      expect(await save(action, config, urls)).toBe(expected);
    });
  });
});
