// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later

import { TestBed } from '@angular/core/testing';
import { TranslocoService } from '@jsverse/transloco';
import { provideCoreTranslateTesting } from '@rero/ng-core';

import { TranslateLabelService } from './translate-label.service';

describe('TranslateLabelService', () => {
  let service: TranslateLabelService;
  let translate: TranslocoService;

  const optionsItems = [
    {
      label: 'Value 1',
      value: 'value1',
      untranslatedLabel: 'Value 1',
      items: [
        {
          label: 'Value 2',
          value: 'value2',
          untranslatedLabel: 'Value 2',
          items: [
            {
              label: 'Value 3',
              value: 'value3',
              untranslatedLabel: 'Value 3',
            },
          ],
        },
      ],
    },
  ];

  const optionsChildren = [
    {
      label: 'Value 1',
      value: 'value1',
      untranslatedLabel: 'Value 1',
      children: [
        {
          label: 'Value 2',
          value: 'value2',
          untranslatedLabel: 'Value 2',
          children: [
            {
              label: 'Value 3',
              value: 'value3',
              untranslatedLabel: 'Value 3',
            },
          ],
        },
      ],
    },
  ];

  const translateFrench = {
    'Value 1': 'Valeur 1',
    'Value 2': 'Valeur 2',
    'Value 3': 'Valeur 3',
  };

  const translateGerman = {
    'Value 1': 'Wert 1',
    'Value 2': 'Wert 2',
    'Value 3': 'Wert 3',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TranslateLabelService, provideCoreTranslateTesting({ fr: translateFrench, de: translateGerman })],
    });

    service = TestBed.inject(TranslateLabelService);
    translate = TestBed.inject(TranslocoService);
  });

  it('should translate cascading labels with items', () => {
    translate.setActiveLang('fr');
    let translatedLabels = service.translateLabel(optionsItems);
    expect(translatedLabels[0].label).toEqual('Valeur 1');
    expect(translatedLabels[0].items[0].label).toEqual('Valeur 2');
    expect(translatedLabels[0].items[0].items[0].label).toEqual('Valeur 3');

    translate.setActiveLang('de');
    translatedLabels = service.translateLabel(optionsItems);
    expect(translatedLabels[0].label).toEqual('Wert 1');
    expect(translatedLabels[0].items[0].label).toEqual('Wert 2');
    expect(translatedLabels[0].items[0].items[0].label).toEqual('Wert 3');
  });

  it('should translate cascading labels with children', () => {
    translate.setActiveLang('fr');
    const translatedLabels = service.translateLabel(optionsChildren);
    expect(translatedLabels[0].label).toEqual('Valeur 1');
    expect(translatedLabels[0].children[0].label).toEqual('Valeur 2');
    expect(translatedLabels[0].children[0].children[0].label).toEqual('Valeur 3');
  });
});
