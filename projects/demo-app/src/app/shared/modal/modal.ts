import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  inject,
  input,
  output,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-modal',
  standalone: true,
  templateUrl: './modal.html',
  styleUrl: './modal.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closed.emit()',
    '(keydown)': 'onKeydown($event)',
  },
})
export class Modal implements AfterViewInit, OnDestroy {
  readonly label = input<string>('Diálogo');

  readonly closed = output<void>();

  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly document = inject(DOCUMENT);

  private readonly previouslyFocused =
    this.document.activeElement as HTMLElement | null;

  ngAfterViewInit(): void {
    const host = this.elementRef.nativeElement as HTMLElement;

    const dialog = host.querySelector(
      '[role="dialog"]',
    ) as HTMLElement | null;

    const firstFocusable = dialog?.querySelector(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ) as HTMLElement | null;

    (firstFocusable ?? dialog)?.focus();
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Tab') return;

    const host = this.elementRef.nativeElement as HTMLElement;

    const dialog = host.querySelector(
      '[role="dialog"]',
    ) as HTMLElement | null;

    if (!dialog) return;

    const focusableElements = Array.from(
      dialog.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ) as HTMLElement[];

    if (focusableElements.length === 0) {
      event.preventDefault();
      dialog.focus();
      return;
    }

    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && this.document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && this.document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  ngOnDestroy(): void {
    if (this.previouslyFocused?.isConnected) {
      this.previouslyFocused.focus();
    }
  }
}
