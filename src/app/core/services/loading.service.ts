import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  private _activeRequests = signal(0);

  /** True whenever at least one HTTP request or manual loader is active */
  readonly isLoading = computed(() => this._activeRequests() > 0);

  show(): void {
    this._activeRequests.update(n => n + 1);
  }

  hide(): void {
    this._activeRequests.update(n => Math.max(0, n - 1));
  }
}
