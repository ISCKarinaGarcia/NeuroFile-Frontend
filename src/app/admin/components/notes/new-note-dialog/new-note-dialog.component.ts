
import { Component,Inject,inject,OnInit} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import { FormBuilder,Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { NotesService } from 'src/app/services/notes/notes.service';
import * as moment from 'moment';
import { Note, Note as NoteInterface } from 'src/app/interfaces/notes/note';
@Component({
  selector: 'app-new-note-dialog',
  templateUrl: './new-note-dialog.component.html',
  styleUrls: ['./new-note-dialog.component.css']
})
export class NewNoteDialogComponent {


  constructor(
    public dialogRef: MatDialogRef<NewNoteDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public expedient_data: any,
    private fb: FormBuilder,
    private notasService: NotesService
  ) {



  }

  notaForm = this.fb.group({
    nota: this.fb.control('',[Validators.required,Validators.maxLength(1000)])
  })

  cancelar(): void {
    this.dialogRef.close();
  }

  registrar(): void {

    if ( this.notaForm.controls.nota.value == ''  ) {
        Swal.fire('Datos Faltantes','La fecha o la nota estan vacias','warning')
        return
    }

    let note:NoteInterface = {
      date: moment(new Date()).format('YYYY-MM-DD h:mm:s'),
      note: this.notaForm.controls.nota.value!,
    }

    Swal.fire({
      title: 'Confirme la información de la nota',
      showDenyButton: true,
      confirmButtonText: 'Correcto',
      denyButtonText: `Editar`,
      text:this.notaForm.controls.nota.value!
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        this.notasService.createNote(note,this.expedient_data.expedient_id)
        .subscribe((res:any) => {
          
          
          if (res.result) {
            
              Swal.fire('Nota Creada','La nota se a creado con exito','success')
              .then(() => {
                this.dialogRef.close()
              })
          }
          
          if((!res.result) && (res.message == 'Note already exist with this date')){
            Swal.fire('Advertencia','Ya existe una nota creda con la fecha actual.','warning')
            .then(() => {
              this.dialogRef.close()
            })
          }
    
    
          if((res.error)){
            Swal.fire('Error','Algo salio mal al tratar de crear la cita','error')
            .then(() => {
              this.dialogRef.close()
            })
          }
        })
      } else if (result.isDenied) {
      }
    })





  }

}
