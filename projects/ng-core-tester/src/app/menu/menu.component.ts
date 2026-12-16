// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { NgClass } from '@angular/common';
import { Component, computed, inject, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { MenuItem, MessageService } from '@openng/optimus-ui/api';
import { Badge } from '@openng/optimus-ui/badge';
import { Menubar } from '@openng/optimus-ui/menubar';
import { Ripple } from '@openng/optimus-ui/ripple';
import { CONFIG, CoreLocaleService } from '@rero/ng-core';

import { AppUserService, UserInfo } from '../service/app-user.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  imports: [Menubar, Ripple, RouterLink, Badge, NgClass],
})
export class MenuComponent {
  messageService = inject(MessageService);
  transloco = inject(TranslocoService);
  router = inject(Router);
  userService = inject(AppUserService);

  private localeService = inject(CoreLocaleService);
  /** The active language, once its translations are loaded. */
  private currentLang: Signal<string> = this.localeService.lang;

  private userInfo: Signal<UserInfo | undefined> = toSignal(this.userService.getUserInfo());

  menuItems: Signal<MenuItem[]> = computed(() => this.buildMenu(this.userInfo(), this.currentLang()));

  private buildMenu(userInfo: UserInfo | undefined, currentLang: string): MenuItem[] {
    const availableLanguages = userInfo?.settings.availableLanguages.map((l) => l.code) ?? [];

    return [
      {
        label: this.transloco.translate('home'),
        icon: 'fa-solid fa-house',
        command: () => {
          this.router.navigate(['/']);
          this.messageService.add({ severity: 'success', detail: 'Home menu selected', life: CONFIG.MESSAGE_LIFE });
        },
      },
      {
        label: this.transloco.translate('Records'),
        id: 'records',
        items: [
          {
            label: this.transloco.translate('Global records'),
            icon: 'fa-solid fa-book',
            routerLink: ['/record', 'search', 'documents'],
          },
          {
            label: this.transloco.translate('UNISI records'),
            icon: 'fa-solid fa-book',
            routerLink: ['/unisi', 'record', 'search', 'documents'],
          },
          {
            label: this.transloco.translate('Backend records'),
            icon: 'fa-solid fa-book',
            routerLink: ['/admin', 'record', 'search', 'documents'],
          },
          {
            label: this.transloco.translate('Documents'),
            icon: 'fa-solid fa-book',
            items: [
              {
                label: this.transloco.translate('Document records'),
                icon: 'fa-solid fa-book',
                routerLink: ['/records', 'documents'],
              },
              {
                label: this.transloco.translate('Document records with query params'),
                icon: 'fa-solid fa-book',
                routerLink: ['/records', 'documents'],
                queryParams: { q: 'anatomic', page: 1, size: 10 },
              },
            ],
          },
          {
            label: this.transloco.translate('Organisation'),
            icon: 'fa-solid fa-industry',
            routerLink: ['/records', 'organisations'],
          },
          {
            label: '',
            separator: true,
          },
          {
            label: this.transloco.translate('Editor'),
            icon: 'fa-solid fa-pen-to-square',
            items: [
              {
                label: this.transloco.translate('Long mode'),
                items: [
                  {
                    label: this.transloco.translate('Add mode'),
                    icon: 'fa-solid fa-circle-plus',
                    routerLink: ['/editor', 'demo'],
                  },
                  {
                    label: this.transloco.translate('Edit mode'),
                    icon: 'fa-solid fa-pencil',
                    routerLink: ['/editor', 'demo', '1'],
                  },
                ],
              },
              {
                label: this.transloco.translate('Simple mode'),
                items: [
                  {
                    label: this.transloco.translate('Add mode'),
                    icon: 'fa-solid fa-circle-plus',
                    routerLink: ['/editor', 'normal'],
                  },
                  {
                    label: this.transloco.translate('Edit mode'),
                    icon: 'fa-solid fa-pencil',
                    routerLink: ['/editor', 'normal', '1'],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        label: 'Rero website',
        id: 'rero_website',
        icon: 'fa-solid fa-up-right-from-square',
        url: 'https://www.rero.ch',
        target: '_blank',
      },
      {
        label: this.transloco.translate('Language'),
        id: 'language',
        icon: 'fa-solid fa-language',
        items: availableLanguages.map((language) => ({
          label: this.transloco.translate(language),
          id: language,
          styleClass: language === currentLang ? 'ui:font-bold' : '',
          command: () => {
            this.transloco.setActiveLang(language);
            this.messageService.add({
              severity: 'info',
              detail: `Selected: ${this.transloco.translate(language)}`,
              summary: `Switch language`,
              life: CONFIG.MESSAGE_LIFE,
            });
          },
        })),
      },
    ];
  }
}
