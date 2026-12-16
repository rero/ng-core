// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { Component, computed, inject, linkedSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { MessageService, ToastMessageOptions } from '@openng/optimus-ui/api';
import { Button } from '@openng/optimus-ui/button';
import { InputText } from '@openng/optimus-ui/inputtext';
import { Select } from '@openng/optimus-ui/select';
import { CoreLocaleService } from '@rero/ng-core';

interface IToastType {
  name: string;
  code: string;
}

/** Translation key of each toast type, by severity. */
const TOAST_TYPES: Record<string, string> = {
  success: 'Success',
  info: 'Info',
  warn: 'Warn',
  error: 'Error',
};

@Component({
  selector: 'app-toast',
  templateUrl: './toast.component.html',
  imports: [Select, FormsModule, InputText, Button, TranslocoPipe],
})
export class ToastComponent {
  private readonly transloco = inject(TranslocoService);
  private readonly messageService = inject(MessageService);

  /** The active language, once its translations are loaded: the labels are translated again. */
  private readonly langChange = inject(CoreLocaleService).lang;

  protected readonly toastTypes = computed<IToastType[]>(() => {
    this.langChange();
    return Object.entries(TOAST_TYPES).map(([code, key]) => ({ name: this.transloco.translate(key), code }));
  });

  // Reset on language change, as the selected option belongs to the previous list.
  protected readonly toastType = linkedSignal<IToastType[], IToastType | undefined>({
    source: this.toastTypes,
    computation: () => undefined,
  });

  protected readonly toastMessage = linkedSignal<string>(() => {
    this.langChange();
    return this.transloco.translate('This is the message');
  });

  protected showToast(): void {
    const message: ToastMessageOptions = {
      severity: 'error',
      summary: this.transloco.translate('Error'),
      detail: this.transloco.translate('Please select a type'),
    };
    const toastType = this.toastType();
    if (toastType) {
      message.summary = toastType.code.toUpperCase();
      message.severity = toastType.code;
      message.text = toastType.name;
      message.detail = this.toastMessage();
    }
    if (message.severity === 'error') {
      message.sticky = true;
      message.closable = true;
    } else {
      message.life = 5000;
    }
    this.messageService.add(message);
  }
}
