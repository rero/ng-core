// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import localeDe from '@angular/common/locales/de';
import localeFr from '@angular/common/locales/fr';
import localeIt from '@angular/common/locales/it';
import { de } from '@openng/optimus-ui-locale/js/de.js';
import { fr } from '@openng/optimus-ui-locale/js/fr.js';
import { it } from '@openng/optimus-ui-locale/js/it.js';
import { Locales } from '@rero/ng-core';

/** Locale data of the languages of the application, added to the ones of ng-core. */
export const APP_LOCALES: Locales = {
  de: { angular: localeDe, optimusUI: de },
  fr: { angular: localeFr, optimusUI: fr },
  it: { angular: localeIt, optimusUI: it },
};
