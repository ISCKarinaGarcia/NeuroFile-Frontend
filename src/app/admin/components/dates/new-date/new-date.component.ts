import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import * as moment from 'moment';
import { Dates } from 'src/app/interfaces/dates/dates.interface';
import { Response } from 'src/app/interfaces/response/response.interface';
import { DatesService } from 'src/app/services/dates/dates.service';
import Swal from 'sweetalert2';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-new-date',
  templateUrl: './new-date.component.html',
  styleUrls: ['./new-date.component.css']
})
export class NewDateComponent implements OnInit{
  constructor(
    public dialogRef: MatDialogRef<NewDateComponent>,
    @Inject(MAT_DIALOG_DATA) public expedient_data: any,
    private fb: FormBuilder,
    private datesService:DatesService,
    private activatedRoute:ActivatedRoute
  ){}

  ngOnInit(): void {
     this.expedient_id = this.expedient_data.expedient_id
  }

  date = this.fb.control('',Validators.required)
  expedient_id = ''

  register(){

    if (this.date.value == '') {
        Swal.fire('Datos faltantes','Ingrese una fecha y hora para registrar la cita','warning')
        .then(() => {
          return
        })
    }

    let new_date:Dates = {
      date: '',
      status: false,
      asistence: -1
    }

    new_date.date =this.date.value!
    new_date.status = true

    this.datesService.createDate(new_date,this.expedient_id)
      .subscribe((res:Response) => {
        if (res.result){
            Swal.fire('Cita Registrada','La cita fue registrada con éxito','success')
              .then(() => {
                this.dialogRef.close()
              })
        }

        if (!res.result && res.message == 'Already exist a date in this day' ){
          Swal.fire('Advertencia','Ya sexiste una cita registrada con esta fecha y hora','warning')
            .then(() => {
              this.dialogRef.close()
            })
      }

        if (res.error) {
          Swal.fire('Error','Algo salio mal al tratar de registrar la cita','error')
          .then(() => {
            this.dialogRef.close()
          })
        }
      })

  }

  cancelar(){
    this.dialogRef.close()
  }

}
