import { Component, OnInit } from '@angular/core';
import {  FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import moment from 'moment';
import { AgendFiltersInterface } from 'src/app/interfaces/agend/agend.filters';
import { DatesFilters } from 'src/app/interfaces/dates/dates.filters';
import { Response } from 'src/app/interfaces/response/response.interface';
import { DiaryService } from 'src/app/services/diary/diary.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css']
})
export class AppointmentListComponent implements OnInit{

  constructor(
    private formBuilder:FormBuilder,
    private diaryService:DiaryService,
    private router:Router
    ){}


  ngOnInit(): void {
    let filters:AgendFiltersInterface =  this.createNewFilter()
    filters.start_date = moment(new Date()).format('YYYY-MM-DD 00:00:00')
    filters.end_date = moment(new Date()).format('YYYY-MM-DD 23:59:59')
    filters.asistence = 'pendiente'
    this.getDates(filters)
  }


    filter = {
    start_date: this.formBuilder.control(new Date().toISOString()),
    end_date: this.formBuilder.control(new Date().toISOString()),
    asistence: this.formBuilder.control('')
  }

  asistenceOptions = [
    {
      description:'Con Asistencia',
      value:'con asistencia'
    },
    {
      description:'Sin Asistencia',
      value:'sin asistencia'
    },
    {
      description:'Pendientes',
      value:'pendiente'
    },
    {
      description:'Todas',
      value:''
    }

  ]

  appoinments = <any>[]

  getDates(filters:AgendFiltersInterface){
    this.diaryService.getDates(filters)
      .subscribe((res:Response) => {        
        
        if (res.result) {  
          this.appoinments = res.data
        }

        if (!res.result) {
          this.appoinments = []

        }

        if(res.error){
          Swal.fire('Error','Ocurrio une error al tratar de obtener las citas','error')
        }
        
      })
  }

  createNewFilter():AgendFiltersInterface{
    let filters:AgendFiltersInterface = {
      start_date: '',
      end_date: '',
      asistence: '',
    }

    return filters
  }

  search(){
    let filters = this.createNewFilter()
    this.filter.start_date.value == '' ?  null:filters.start_date = moment(this.filter.start_date.value).format('YYYY-MM-DD 00:00:00')
    this.filter.end_date.value == '' ?  null:filters.end_date = moment(this.filter.end_date.value).format('YYYY-MM-DD 23:59:59')
    this.filter.start_date.value == '' && this.filter.end_date.value == '' ?  null:null
    filters.asistence = this.filter.asistence.value
    this.getDates(filters)



  }

  confirmAsistence(id:number){

    Swal.fire({
      title: '¿Desea confirmar la asistencia de ésta cita?',
      showDenyButton: true,
      confirmButtonText: 'Si',
      denyButtonText: `No`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        let data = {
          asistence: 1
        }
    
        this.diaryService.confirmaAsistence(id,data)
          .subscribe((res:Response) => {
            if (res.result) {
              Swal.fire('Confirmada','Cita confirmada con éxito','success')
                .then(() => {
                  let filters =  this.createNewFilter()
                  filters.start_date = moment().format('YYYY-MM-DD 00:00:00')
                  filters.end_date = moment().format('YYYY-MM-DD 23:59:59')
                  filters.asistence = 'pendiente'
                  this.getDates(filters)
                })
            }
            if(!res.result){
              Swal.fire('Ups','No fue posible confirmar la asistencia!','warning')
            }
            
    
            if(res.error){
              Swal.fire('Error','Ocurrio une error al tratar de confirmar la cita','error')
            }
          })
      } else if (result.isDenied) {
      }
    })


  }

  confirmLack(id:number){

    Swal.fire({
      title: '¿Desea confirmar la falta a esta cita?',
      showDenyButton: true,
      confirmButtonText: 'Si',
      denyButtonText: `No`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        let data = {
          asistence: 0
        }
    
        this.diaryService.confirmaLack(id,data)
          .subscribe((res:Response) => {
            if (res.result) {
              Swal.fire('Confirmada','Falta confirmada con éxito','success')
                .then(() => {
                  let filters:AgendFiltersInterface =  this.createNewFilter()
                  this.getDates(filters)
                })
            }
    
            if (!res.result) {
              Swal.fire('Ups','No fue posible confirmar la falta!','warning')
    
            }
    
    
    
            if(res.error){
              Swal.fire('Error','Ocurrio une error al tratar de cancelar la cita','error')
            }
            
          })
      } else if (result.isDenied) {
      }
    })

  }

  redirect(expedient_id:number){    
    this.router.navigate([`admin/expedientes/detalle/${expedient_id}`])
  }

}
