import { Component, OnInit } from '@angular/core';
import { NotesFilters } from 'src/app/interfaces/notes/notes.filter';
import { NotesService } from 'src/app/services/notes/notes.service';
import { Response as ResponseInterface } from 'src/app/interfaces/response/response.interface';
import * as moment from 'moment';
import { NewNoteDialogComponent } from '../new-note-dialog/new-note-dialog.component';
import { ViewNoteDialogComponent } from '../view-note-dialog/view-note-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import Swal from 'sweetalert2';
import { Router,ActivatedRoute } from '@angular/router';
import { ExportNoteService } from 'src/app/services/export/notes/note.service';
@Component({
  selector: 'app-notes-list',
  templateUrl: './notes-list.component.html',
  styleUrls: ['./notes-list.component.css']
})
export class NotesListComponent implements OnInit {

  constructor(
    private clinicalNotesService: NotesService,
    public dialog: MatDialog,
    private activatedRoute:ActivatedRoute,
    private exportClinicalNoteService:ExportNoteService ) {

  }

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe(params => {
      this.expedient_id = params.get('id')!      
    })  
    let filter:NotesFilters = this.createNewFilter()
    this.getNotes(filter,this.expedient_id)
  }

  expedient_id = ''
  clinical_notes = <any>[]
  clinicals_notes_filter: NotesFilters = {
    start_date: '',
    end_date: '',
    filter: false
  }

  //Search the notes accord to the filters
  search() {
    
    let filters: NotesFilters = this.createNewFilter()

    filters.filter = true

    this.clinicals_notes_filter.start_date == '' ? null : filters.start_date = moment(new Date(this.clinicals_notes_filter.start_date)).format('YYYY-MM-DD 00:00:00')
    this.clinicals_notes_filter.end_date == '' ? null : filters.end_date = moment(new Date(this.clinicals_notes_filter.end_date)).format('YYYY-MM-DD 23:59:59')
    this.clinicals_notes_filter.start_date == '' && this.clinicals_notes_filter.end_date == '' ? null : null

    this.getNotes(filters,this.expedient_id)
  }

  //Open the dialog that allow create a new clinical note
  openDialogNewNote(enterAnimationDuration: string, exitAnimationDuration: string): void {
    this.dialog.open(NewNoteDialogComponent, {
      data: {
        expedient_id: this.expedient_id
      },
      width: '500px',
      enterAnimationDuration,
      exitAnimationDuration,
    }).afterClosed().subscribe(() => {

      let filters: NotesFilters = this.createNewFilter()
      this.getNotes(filters,this.expedient_id)

    })

  }


  //Delte a note
  deleteNote(id: string) {
    //Show confirm dialog
    Swal.fire({
      title: '¿Desea eliminar el la nota?',
      showDenyButton: true,
      confirmButtonText: 'Si',
      denyButtonText: `No`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        this.clinicalNotesService.deleteNote(id)
          .subscribe((res: ResponseInterface) => {
            if (res.result) {
              Swal.fire('Nota eliminada', 'Nota eliminada correctamente', 'success')
                .then(() => {
                  let filters: NotesFilters = this.createNewFilter()
                  this.getNotes(filters,this.expedient_id)

                })
            }
          })
      } else if (result.isDenied) {
      }
    })
  }

  //get all the expedient's notes
  getNotes(filters:NotesFilters,expedient_id:string){
    this.clinicalNotesService.getNotes(expedient_id,filters)
    .subscribe((res:ResponseInterface) => {
      console.log('res notes',res);
      
      if (res.result) {
        this.clinical_notes = res.data
        return
      } 
      this.clinical_notes = []
    })

  }

  //Create a new variable of NotesFilter type ant return it
  createNewFilter():NotesFilters {
    let filters: NotesFilters = {
      start_date: '',
      end_date: '',
      filter: false
    }

    return filters
  }

  //Open dialog view note
  openDialogViewNote(enterAnimationDuration: string, exitAnimationDuration: string,note_id:number): void {
    this.dialog.open(ViewNoteDialogComponent, {
      data: {
        note: note_id
      },
      width: '500px',
      enterAnimationDuration,
      exitAnimationDuration,
    }).afterClosed().subscribe(() => {
      let filters: NotesFilters = this.createNewFilter()
      this.getNotes(filters,this.expedient_id)

    })

  }

  //Export note to pdf
  export(note:any){
      this.exportClinicalNoteService.exportClinicalNote(note)
  }

}
