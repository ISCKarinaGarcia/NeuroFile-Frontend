import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ExpedientInterface } from 'src/app/interfaces/expedients/expedient.interface';
import { Response  as ResponseInterface} from 'src/app/interfaces/response/response.interface';
import { UsersFilters } from 'src/app/interfaces/users/users.filters.interface';
import { ExpedientsService } from 'src/app/services/expedients/expedients.service';
import { ExportExpedientService } from 'src/app/services/export/expedients/expedient.service';
import { UserDataService } from 'src/app/services/user-data/user-data.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-expedients-lits',
  templateUrl: './expedients-lits.component.html',
  styleUrls: ['./expedients-lits.component.css']
})
export class ExpedientsLitsComponent implements OnInit{

  constructor(private expedientsServices:ExpedientsService,private userDataService:UserDataService,private router:Router,private exportExpedientService:ExportExpedientService){

  }
  
  filters ={
    name: '',
    lastname: '',
    second_lastname: '',
    status: '',
    filter: false,
  }

  user_id= this.userDataService.getUserData().id!

  expedients:Array<any> = []

  ngOnInit(): void {
    this.getExpedients()
  }

  getExpedients(){
    this.expedientsServices.getExpedients(this.filters,this.user_id)
      .subscribe( (res:ResponseInterface) => {        
        if ((res.result) && (res.data.length > 0)) {
            this.expedients = res.data
        }

        if ((!res.result) && (res.data.length == 0) ) {
          this.expedients = []

        }

        if ((res.error) ) {
          Swal.fire('Ups','Ocurrio un error al tratar de obtener los expedientes','error')
        }
      })
  }

  search(){

    this.filters.filter = true
    this.getExpedients()
  }

  viewDetail(expedient_id:number){
    this.router.navigate(['admin/expedientes/detalle',expedient_id])
  }

  deleteExpedient(id:number){

    Swal.fire({
      title: '¿Desea eliminar el expediente?',
      showDenyButton: true,
      confirmButtonText: 'Si',
      denyButtonText: `No`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        
        this.expedientsServices.deleteExpedient(id)
        .subscribe((res:ResponseInterface) => {
          console.log('res deleteExpedient',res);

          if (res.result) {
            Swal.fire('Expediente eliminado','Expediente eliminado con éxito','success')
              .then(() => {
                this.filters.name = ''
                this.filters.lastname = '',
                this.filters.second_lastname = ''
                this.filters.status =  'false'
                this.filters.filter = false
                this.getExpedients()
              })
          }
        })

      } else if (result.isDenied) {
      }
    })


  }


  export(id:number){
    

    this.exportExpedientService.main(id.toString())
  }
}
