import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/components/login/login.component';
import { LayoutComponent } from './admin/components/layout/layout.component';
import { AuthGuard } from './guards/auth.guard';
import { AuthLayoutComponent } from './auth/components/auth-layout/auth-layout.component';
import { RedirectGuard } from './guards/redirect.guard';

const routes: Routes = [
  {
    path:'auth',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule),
    component: AuthLayoutComponent
  },
    {
    canActivate: [AuthGuard,RedirectGuard],
    path:'admin',
    loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule),
    component: LayoutComponent
  },
  {
    path:'',
    redirectTo: '/auth/login',
    pathMatch: 'full',
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
