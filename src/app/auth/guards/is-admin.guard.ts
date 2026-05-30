import {CanMatchFn, Route, Router, UrlSegment} from '@angular/router';
import {inject} from '@angular/core';
import {AuthService} from '../services/auth.service';
import {firstValueFrom} from 'rxjs';

export const isAdministrator: CanMatchFn = async (
  route: Route,
  segments: UrlSegment[]
) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  await firstValueFrom( authService.checkAuthStatus())

  return authService.isAdmin();
};

