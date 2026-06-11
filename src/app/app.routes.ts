import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main-layout.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { UsersComponent } from './features/users/users.component';
import { UserFormComponent } from './features/users/user-form.component';
import { UserDetailComponent } from './features/users/user-detail.component';
import { LoginComponent } from './features/auth/login.component';
import { HomeComponent } from './features/home/home.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent, title: 'Login' },
  { path: 'home', component: HomeComponent, title: 'Home' },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent, title: 'Dashboard' },
      { path: 'users', component: UsersComponent, title: 'Users' },
      { path: 'users/create', component: UserFormComponent, title: 'Create User' },
      { path: 'users/edit/:id', component: UserFormComponent, title: 'Edit User' },
      { path: 'users/:id', component: UserDetailComponent, title: 'User Profile' },
    ],
  },
];