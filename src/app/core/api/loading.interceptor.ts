import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { LoadingService } from '../services/loading.service';

/** Routes where the global loading spinner should NOT be shown */
const EXCLUDED_ROUTES = ['/login'];

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const loadingService = inject(LoadingService);
  const router = inject(Router);

  const currentUrl = router.url;
  const isExcluded = EXCLUDED_ROUTES.some(route => currentUrl.startsWith(route));

  if (isExcluded) {
    return next(req);
  }

  loadingService.show();

  return next(req).pipe(
    finalize(() => loadingService.hide())
  );
};
