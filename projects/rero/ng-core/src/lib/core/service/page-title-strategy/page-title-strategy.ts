// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { DestroyRef, inject, Service } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';

import { Config, CoreConfigService } from '../core-config/core-config.service';

@Service()
export class PageTitleStrategy extends TitleStrategy {
  private title = inject(Title);
  private config: Config = inject(CoreConfigService);
  private transloco = inject(TranslocoService);
  private lastRouterState: RouterStateSnapshot | null = null;

  constructor() {
    super();
    // Emits once the translations of the active language are loaded.
    this.transloco
      .selectTranslation()
      .pipe(takeUntilDestroyed(inject(DestroyRef)))
      .subscribe(() => {
        if (this.lastRouterState) {
          this.updateTitle(this.lastRouterState);
        }
      });
  }

  override updateTitle(routerState: RouterStateSnapshot): void {
    this.lastRouterState = routerState;

    const routeTitle = this.buildTitle(routerState);
    const projectTitle = this.config.projectTitle ?? '';
    const translatedRouteTitle = routeTitle ? this.transloco.translate(routeTitle) : '';

    const fullTitle =
      translatedRouteTitle && projectTitle
        ? `${translatedRouteTitle} | ${projectTitle}`
        : translatedRouteTitle || projectTitle || '-';

    this.title.setTitle(fullTitle);
  }
}
