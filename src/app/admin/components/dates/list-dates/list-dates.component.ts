import { Component, OnInit } from '@angular/core';
import { NotesFilters } from 'src/app/interfaces/notes/notes.filter';
import { ActivatedRoute } from '@angular/router';
import { DatesFilters } from 'src/app/interfaces/dates/dates.filters';
import { Dates } from 'src/app/interfaces/dates/dates.interface';
import { DatesService } from 'src/app/services/dates/dates.service';
import { Response } from 'src/app/interfaces/response/response.interface';
import * as moment from 'moment';
import Swal from 'sweetalert2'
import { MatDialog } from '@angular/material/dialog';
import { NewDateComponent } from '../new-date/new-date.component';
import { AgendFiltersInterface } from 'src/app/interfaces/agend/agend.filters';
@Component({
  selector: 'app-list-dates',
  templateUrl: './list-dates.component.html',
  styleUrls: ['./list-dates.component.css']
})
export class ListDatesComponent implements OnInit {

  constructor(
    private activatedRoute: ActivatedRoute,
    private datesServices: DatesService,
    public dialog: MatDialog,

  ) { }

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      this.expedient_id = params.get('id')!
    })

    let filter: DatesFilters = this.createNewFilter()
    this.getDates(filter)

  }

  expedient_id = ''
  dates_filter: DatesFilters = {
    start_date: '',
    end_date: '',
  }
  dates = <any>[]

  getDates(filters: DatesFilters) {

    this.datesServices.getDates(filters, this.expedient_id)
      .subscribe((res: Response) => {
        console.log('datesServices getDates res',res);
        
        if (res.result) {
          this.dates = res.data
          return
        }

        this.dates = []

      })
  }

  createNewFilter(): DatesFilters {
    let filter: DatesFilters = {
      start_date: '',
      end_date: '',
    }

    return filter
  }

  search() {

    let filters: DatesFilters = this.createNewFilter()
    this.dates_filter.start_date == '' ? null : filters.start_date = moment(this.dates_filter.start_date).format('YYYY-MM-DD 00:00:00')
    this.dates_filter.end_date == '' ? null : filters.end_date = moment(this.dates_filter.end_date).format('YYYY-MM-DD 23:59:59')
    this.dates_filter.start_date == '' && this.dates_filter.end_date == '' ? null : null

    console.log('filters',filters);
    
    this.getDates(filters)




  }

  cancelDate(id: number) {
    let data = {
      status: false
    }
    this.datesServices.cancelDate(id,data)
      .subscribe((res:Response) => {
        
        if (res.result) {
          Swal.fire('Cita cacelada','La cita fue cancelada con éxito','success')
          .then(() => {
            let filters = this.createNewFilter()
            this.getDates(filters)
          })
        }

        if (res.error) {
          Swal.fire('Ups','Algo salio mal al tratar de cancelar la cita','error')
        }
      })
  }

  deleteDate(id: number) {
    Swal.fire({
      title: '¿Desea eliminar la cita?',
      showDenyButton: true,
      confirmButtonText: 'Si',
      denyButtonText: `No`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        this.datesServices.deleteDate(id)
          .subscribe((res: Response) => {
            if (res.result) {
              Swal.fire('Cita elimnada', 'La cita fue eliminada con éxito', 'success')
                .then(() => {
                  let filters = this.createNewFilter()
                  this.getDates(filters)
                })
            }
          })
      } else if (result.isDenied) {
      }
    })

  }

  confirmDate(id: number) {
    let data = {
      status: true
    }
    this.datesServices.confirmDate(id,data)
      .subscribe((res:Response) => {
        if (res.result) {
          Swal.fire('Cita confirmada','La cita fue confirmada con éxito','success')
          .then(() => {
            let filters = this.createNewFilter()
            this.getDates(filters)
          })
        }

        if (res.error) {
          Swal.fire('Ups','Algo salio mal al tratar de confirmar la cita','error')
        }
      })
  }


  //Open the dialog that allow create a new clinical note
  openDialogNewDate(enterAnimationDuration: string, exitAnimationDuration: string): void {
    this.dialog.open(NewDateComponent, {
      data: {
        expedient_id: this.expedient_id
      },
      width: '500px',
      enterAnimationDuration,
      exitAnimationDuration,
    }).afterClosed().subscribe(() => {

      let filters: DatesFilters = this.createNewFilter()
      this.getDates(filters)

    })

  }

  

}
