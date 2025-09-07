import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsersListComponent } from './components/users/users-list/users-list.component';
import { AuthGuard } from '../guards/auth.guard';
import { ExpedientsLitsComponent } from './components/expedients/expedients-lits/expedients-lits.component';
import { ExpedientsCreationComponent } from './components/expedients/expedients-creation/expedients-creation.component';
import { ExpedientsDetailComponent } from './components/expedients/expedients-detail/expedients-detail.component';
import { NotesListComponent } from './components/notes/notes-list/notes-list.component';
import { AppointmentListComponent } from './components/agend/appointment-list/appointment-list.component';
const routes: Routes = [
  {
    canActivate:[AuthGuard],
    path:'usuarios',
    component: UsersListComponent
  },
  {
    canActivate:[AuthGuard],
    path:'expedientes',
    component: ExpedientsLitsComponent
  },
  {
    canActivate:[AuthGuard],
    path:'expedientes/creacion',
    component: ExpedientsCreationComponent
  },
  {
    canActivate:[AuthGuard],
    path:'expedientes/detalle/:id',
    component: ExpedientsDetailComponent
  },
  {
    canActivate:[AuthGuard],
    path:'agenda',
    component: AppointmentListComponent
  },
  {
    path:'',
    redirectTo:'/admin/agenda',
    pathMatch: 'full',
  }

  
]
;

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
