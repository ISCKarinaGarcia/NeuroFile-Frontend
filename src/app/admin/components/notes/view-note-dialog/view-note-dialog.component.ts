import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import * as moment from 'moment';
import { NotesService } from 'src/app/services/notes/notes.service';
import Swal from 'sweetalert2';
import { Note as NoteInterface } from 'src/app/interfaces/notes/note';
import { Response } from 'src/app/interfaces/response/response.interface';
@Component({
  selector: 'app-view-note-dialog',
  templateUrl: './view-note-dialog.component.html',
  styleUrls: ['./view-note-dialog.component.css']
})
export class ViewNoteDialogComponent implements OnInit{

  constructor(
    public dialogRef: MatDialogRef<ViewNoteDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private notasService: NotesService
  ) {



  }
  ngOnInit(): void {
    this.note_id  = this.data.note    
    this.notasService.getNote(this.note_id)
      .subscribe((res:Response) => {
        if (res.result) {
            this.notaForm.controls.nota.setValue(res.data[0].nota)
        }
      })
  }

  notaForm = this.fb.group({
    nota: this.fb.control('',[Validators.required,Validators.maxLength(1000)])
  })
  note_id = ''

  cancel(): void {
    this.dialogRef.close();
  }

  export(){

  }

}
