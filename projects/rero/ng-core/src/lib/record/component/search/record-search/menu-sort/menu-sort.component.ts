// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { NgClass } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { MenuItem, MenuItemCommandEvent } from '@openng/optimus-ui/api';
import { Button } from '@openng/optimus-ui/button';
import { Menu } from '@openng/optimus-ui/menu';

import { CoreLocaleService } from '../../../../../translate/service/locale/locale.service';
import { SortOption } from '../../../../model/record-search.interface';
import { RecordSearchStore } from '../../store/record-search.store';

@Component({
  selector: 'ng-core-menu-sort',
  templateUrl: './menu-sort.component.html',
  imports: [Menu, Button, NgClass, TranslocoPipe],
})
export class MenuSortComponent {
  protected transloco = inject(TranslocoService);
  private localeService = inject(CoreLocaleService);
  protected store = inject(RecordSearchStore);

  selectedOption = computed(() =>
    this.store.config().sortOptions.find((opt: SortOption) => opt.value === this.store.activeSort()),
  );

  options = computed(() => {
    this.localeService.lang(); // track language changes to re-evaluate translations
    return this.sortOptions();
  });

  /** Return the sort options from config, translated and sorted alphabetically. */
  sortOptions(): MenuItem[] {
    const translations: MenuItem[] = [];
    this.store.config().sortOptions.map((option: SortOption) => {
      if (option.label) {
        const newOption: MenuItem = { label: option.label, value: option.value, icon: option.icon };
        newOption.label = this.transloco.translate(option.label);
        newOption.command = (event: MenuItemCommandEvent) => {
          if (event.item?.value) {
            this.store.updateSort(event.item.value);
            this.store.updatePage(1);
          }
        };
        translations.push(newOption);
      }
    });
    return translations.sort((a: MenuItem, b: MenuItem) => a.label!.localeCompare(b.label!));
  }
}
