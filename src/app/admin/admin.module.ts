import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { LayoutComponent } from './components/layout/layout.component';
import { UsersListComponent } from './components/users/users-list/users-list.component';
import { CreateUserDialogComponent } from './components/users/create-user-dialog/create-user-dialog.component';
import { MaterialModule } from '../material/material.module';
import { SideNavComponent } from './components/shared/side-nav/side-nav.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { EditUserDialogComponent } from './components/users/edit-user-dialog/edit-user-dialog.component';
import { ExpedientsLitsComponent } from './components/expedients/expedients-lits/expedients-lits.component';
import { ExpedientsCreationComponent } from './components/expedients/expedients-creation/expedients-creation.component';
import { ExpedientsDetailComponent } from './components/expedients/expedients-detail/expedients-detail.component';
import { NewNoteDialogComponent } from './components/notes/new-note-dialog/new-note-dialog.component';
import { NotesListComponent } from './components/notes/notes-list/notes-list.component';
import { ViewExpedientComponent } from './components/expedients/view-expedient/view-expedient.component';
import { NewDateComponent } from './components/dates/new-date/new-date.component';
import { EditDateComponent } from './components/dates/edit-date/edit-date.component';
import { ListDatesComponent } from './components/dates/list-dates/list-dates.component';
import { ViewNoteDialogComponent } from './components/notes/view-note-dialog/view-note-dialog.component';
import { AppointmentListComponent } from './components/agend/appointment-list/appointment-list.component';


@NgModule({
  declarations: [
    LayoutComponent,
    UsersListComponent,
    CreateUserDialogComponent,
    SideNavComponent,
    EditUserDialogComponent,
    ExpedientsLitsComponent,
    ExpedientsCreationComponent,
    ExpedientsDetailComponent,
    NewNoteDialogComponent,
    NotesListComponent,
    ViewExpedientComponent,
    NewDateComponent,
    EditDateComponent,
    ListDatesComponent,
    ViewNoteDialogComponent,
    AppointmentListComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    MaterialModule,
    MatToolbarModule,
    MatButtonModule,
    MatSidenavModule,
    MatIconModule,
    MatListModule
  ]
})
export class AdminModule { }
