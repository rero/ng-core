// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { Component, inject } from '@angular/core';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { ConfirmationService, MessageService } from '@openng/optimus-ui/api';
import { Button } from '@openng/optimus-ui/button';
import { CONFIG } from '@rero/ng-core';

@Component({
  selector: 'app-dialog',
  templateUrl: './app-dialog.component.html',
  imports: [Button, TranslocoPipe],
})
export class AppDialogComponent {
  translate = inject(TranslocoService);
  confirmationService = inject(ConfirmationService);
  messageService = inject(MessageService);

  confirm(event: Event): void {
    this.confirmationService.confirm({
      target: event.target as EventTarget,
      closable: false,
      acceptLabel: this.translate.translate('Yes'),
      rejectLabel: this.translate.translate('No'),
      message: this.translate.translate('Are you sure that you want to proceed?'),
      header: this.translate.translate('Confirmation'),
      icon: 'fa-solid fa-triangle-exclamation fa-2x ui:!text-red-500 ui:animate-pulse',
      rejectButtonStyleClass: 'p-button-text',
      accept: () => {
        this.messageService.add({
          severity: 'info',
          summary: this.translate.translate('Confirmed'),
          detail: this.translate.translate('You have accepted'),
          life: CONFIG.MESSAGE_LIFE,
        });
      },
      reject: () => {
        this.messageService.add({
          severity: 'error',
          summary: this.translate.translate('Rejected'),
          detail: this.translate.translate('You have rejected'),
          sticky: true,
          closable: true,
        });
      },
    });
  }
}
