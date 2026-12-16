// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later

import { EnvironmentProviders, InjectionToken, makeEnvironmentProviders, Provider } from '@angular/core';
import { TitleStrategy } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ConfirmationService, MessageService } from '@openng/optimus-ui/api';
import { DialogService } from '@openng/optimus-ui/dynamicdialog';

import { NgCoreTranslateService } from '../translate/service/translate/translate-service';
import { PageTitleStrategy } from './service/page-title-strategy/page-title-strategy';

/**
 * Set by provideCore(), so the optional providers can check it is registered.
 */
export const NG_CORE_PROVIDED = new InjectionToken<boolean>('NG_CORE_PROVIDED');

/**
 * Optional feature of provideCore(), such as withDialogs(), withPageTitle()
 * or withBarcodeScanner() of @rero/ng-core/barcode-scanner.
 */
export interface CoreFeature {
  kind: string;
  providers: Provider[];
}

/**
 * Provide the core of ng-core: the translate service, and the confirmation
 * and message services of Optimus UI.
 *
 * The other parts are opted in with features, so the applications that do
 * not use them leave their code out of the bundle.
 *
 * @example
 * provideCore(withDialogs(), withPageTitle())
 */
export function provideCore(...features: CoreFeature[]): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: NG_CORE_PROVIDED, useValue: true },
    ConfirmationService,
    MessageService,
    {
      provide: TranslateService,
      useClass: NgCoreTranslateService,
    },
    ...features.flatMap((feature) => feature.providers),
  ]);
}

/**
 * Provide the dialog service of Optimus UI to the whole application, for
 * unsavedChangesGuard and the dialogs opened by the application.
 *
 * It brings the dynamic dialog of Optimus UI in the bundle: an application
 * without dialog leaves it out. provideCoreFormly() provides it too.
 */
export function withDialogs(): CoreFeature {
  return { kind: 'dialogs', providers: [DialogService] };
}

/**
 * Set the page title from the translated title of the route and the project
 * title of CoreConfigService: `Route title | Project title`.
 *
 * Without this feature, Angular sets the route title as it is; an application
 * embedded in a page keeps the title of the page.
 */
export function withPageTitle(): CoreFeature {
  return { kind: 'pageTitle', providers: [{ provide: TitleStrategy, useClass: PageTitleStrategy }] };
}
