// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { TranslocoService } from '@jsverse/transloco';
import { FormlyFieldConfig } from '@ngx-formly/core';
import { MenuItem } from '@openng/optimus-ui/api';
import { Button } from '@openng/optimus-ui/button';
import { TieredMenu } from '@openng/optimus-ui/tieredmenu';
import { Tooltip } from '@openng/optimus-ui/tooltip';
import { CoreLocaleService } from '@rero/ng-core';
import { merge, of, switchMap } from 'rxjs';

import { DropdownLabelEditorComponent } from '../dropdown-label-editor/dropdown-label-editor.component';

@Component({
  selector: 'ng-core-label-editor',
  templateUrl: './label.component.html',
  imports: [NgTemplateOutlet, DropdownLabelEditorComponent, Button, TieredMenu, Tooltip],
})
export class LabelComponent {
  protected transloco = inject(TranslocoService);
  private readonly localeService = inject(CoreLocaleService);

  // Current field
  readonly field = input.required<FormlyFieldConfig>();

  items = signal<MenuItem[]>([]);

  // Subscribes to translate.selectTranslate() so the label re-renders on language change
  // in zoneless mode. switchMap re-subscribes when field() changes.
  readonly label = toSignal(
    toObservable(this.field).pipe(
      switchMap((field) => {
        const untranslated = field.props?.['untranslatedLabel'] ?? field.props?.label;
        return untranslated ? this.transloco.selectTranslate(untranslated) : of('');
      }),
    ),
    { initialValue: '' },
  );

  // Tracks props.required reactively — Formly mutates props directly (plain JS),
  // so we subscribe to fieldChanges to propagate the change into a signal.
  readonly required = signal(false);

  readonly isRoot = computed(() => this.field().props?.isRoot ?? false);

  readonly getIndex = computed(() => {
    const field = this.field();
    return field?.parent?.type === 'array' ? Number(field.key) : 0;
  });

  // Writable signal — Formly mutates fieldGroup items (hide flag) without changing the field
  // reference, so computed() would not recompute. Updated explicitly via fieldChanges subscriptions.
  readonly hasMenu = signal(false);

  // Writable signal — field.hide is mutated directly by Formly without changing the field reference.
  readonly canRemove = signal(false);

  readonly canAdd = computed(() => {
    const field = this.field();
    if (field.parent?.type === 'array') {
      return field.parent.props?.canAdd();
    }
    return false;
  });

  // Writable signal — field.fieldGroup array is mutated (items added/removed) without reference change.
  readonly canAddItem = signal(false);

  constructor() {
    // Update items when field changes or its children's hidden state changes.
    // Also tracks props.required via fieldChanges (Formly mutates props directly).
    effect((onCleanup) => {
      const field = this.field();
      this.required.set(field.props?.required ?? false);
      this._updateHasMenu();
      this._updateCanRemove();
      this._updateCanAddItem();
      this.updateItems();

      const subs: (() => void)[] = [];

      if (field.options?.fieldChanges) {
        const sub = field.options.fieldChanges.subscribe(() => {
          this.required.set(field.props?.required ?? false);
          this._updateCanRemove();
          this._updateCanAddItem();
        });
        subs.push(() => sub.unsubscribe());
      }

      const fields = this.getFieldGroup(field);
      if (fields?.length) {
        const sub = merge(...fields.map((child) => child.options?.fieldChanges)).subscribe((changes) => {
          if (changes.type === 'hidden') {
            this._updateHasMenu();
            this.updateItems();
          }
        });
        subs.push(() => sub.unsubscribe());
      }

      onCleanup(() => subs.forEach((fn) => fn()));
    });

    // Update items on language change, once its translations are loaded.
    effect(() => {
      this.localeService.lang();
      untracked(() => this.updateItems());
    });
  }

  private _updateCanRemove(): void {
    const field = this.field();
    switch (field.parent?.type) {
      case 'object':
        if (!field.props?.editorConfig?.longMode) {
          this.canRemove.set(false);
          return;
        }
        this.canRemove.set(!this.required() && !field.hide);
        return;
      case 'array':
        this.canRemove.set(field.parent.props?.canRemove());
        return;
      default:
        this.canRemove.set(false);
    }
  }

  private _updateCanAddItem(): void {
    const field = this.field();
    if (field.type === 'array' && field.props?.canAdd) {
      this.canAddItem.set(field.props.canAdd() && field.fieldGroup?.length === 0);
    } else {
      this.canAddItem.set(false);
    }
  }

  private _updateHasMenu(): void {
    const field = this.field();
    if (field?.fieldGroup?.[0]?.type === 'multischema' || field.fieldGroup == null) {
      this.hasMenu.set(false);
      return;
    }
    this.hasMenu.set(
      !!(
        (this.hiddenFieldGroup(this.getFieldGroup(field)).length > 0 || field.props?.helpURL) &&
        field.props?.editorConfig?.longMode
      ),
    );
  }

  updateItems(): void {
    const field = this.field();
    const fieldGroup = this.getFieldGroup(field);
    if (this.hasMenu() && fieldGroup) {
      this.items.set(
        this.hiddenFieldGroup(fieldGroup).map((f: any) => {
          if (!f.props.untranslatedLabel) {
            f.props.untranslatedLabel = f.props.label;
          }
          return {
            label: this.transloco.translate(f.props.untranslatedLabel),
            command: () => this.show(f),
          };
        }),
      );
    }
  }

  /** Get the list of children fields of a given field.
   *
   * This is more complicated for multischema, the formlyField should be extracted
   * from the children of children.
   *
   * @param field FormlyFieldConfig - the field to get the fieldGroup.
   * @returns Array of FormlyFieldConfig - the list of the children fields.
   */
  getFieldGroup(field: FormlyFieldConfig): FormlyFieldConfig[] | undefined {
    // multischema has a nested structure object['enum', 'object'], enum is the oneOf select
    // and object['object'] are all the possible oneOf entries
    // [0] is the enum i.e. (select) for the oneOf
    const multischemaFieldGroup = field.fieldGroup?.[0];
    if (multischemaFieldGroup?.type === 'multischema') {
      let activeGroups = multischemaFieldGroup.fieldGroup?.[1]?.fieldGroup;
      if (activeGroups?.length) {
        activeGroups = activeGroups.filter((f) => f.hide === false);
        return activeGroups;
      }
    }
    return field.fieldGroup;
  }

  /**
   * Filter the fieldGroup to return the list of hidden fields.
   * @param fieldGroup - FormlyFieldConfig[], the fieldGroup to filter
   * @returns FormlyFieldConfig[], the filtered list
   */
  hiddenFieldGroup(fieldGroup?: FormlyFieldConfig[]): FormlyFieldConfig[] {
    if (!fieldGroup) {
      return [];
    }
    return fieldGroup.filter((f) => f.hide && !f?.expressions?.hide);
  }

  /**
   * Hide the field
   * @param field - FormlyFieldConfig, the field to hide
   */
  remove(): void {
    const field = this.field();
    if (field?.parent?.type === 'object') {
      if (field.props?.setHide) {
        field.props.setHide(field, true);
      } else {
        field.hide = true;
      }
    }
    if (field?.parent?.type === 'array') {
      field.parent.props?.remove(this.getIndex());
    }
  }

  /**
   * Show the field
   * @param field - FormlyFieldConfig, the field to show
   */
  show(field: FormlyFieldConfig): void {
    if (field.props?.setHide) {
      field.props.setHide(field, false);
    } else {
      field.hide = false;
    }
  }

  /**
   * Add a new item element
   */
  addItem(): void {
    const field = this.field();
    if (field.type === 'array') {
      field.props?.add(0);
    }
  }

  /**
   * Add a array item after the current field.
   */
  add(): void {
    const field = this.field();
    if (field.parent?.type === 'array') {
      field.parent.props?.add(this.getIndex() + 1);
    }
  }
}
