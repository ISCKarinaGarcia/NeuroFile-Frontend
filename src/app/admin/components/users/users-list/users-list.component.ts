import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { CreateUserDialogComponent } from '../create-user-dialog/create-user-dialog.component';
import { EditUserDialogComponent } from '../edit-user-dialog/edit-user-dialog.component';
import { UsersService } from 'src/app/services/users/users.service';
import { Response as ResponseInterface } from 'src/app/interfaces/response/response.interface';
import { UsersFilters as UsersFiltersInterface} from 'src/app/interfaces/users/users.filters.interface';
import { HttpParams } from '@angular/common/http';
import { Users } from 'src/app/interfaces/users/users.interface';
import Swal from 'sweetalert2';
import { Paginator } from 'src/app/interfaces/paginator/paginator.interface';
import {PageEvent} from '@angular/material/paginator';
import { LocalizedString } from '@angular/compiler';
@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.css']
})
export class UsersListComponent implements OnInit { 



  constructor(
    private formBuilder:FormBuilder,
    public dialog: MatDialog,
    private userService:UsersService

  ){


    
  }
  ngOnInit(): void {
    this.getUsers()
  }

  //PAGINATOR
  pageEvent!: PageEvent;



  users:any
  name = this.formBuilder.control('')
  lastname = this.formBuilder.control('')
  second_lastname = this.formBuilder.control('')
  status_aux = this.formBuilder.control('')
  status_options = [
    {
      description: 'Activo',
      value:'true'
    },
    {
      description: 'Inactivo',
      value:'false'
    },
    {
      description: 'Todos',
      value:''
    }
  ]

  filters:UsersFiltersInterface = {
    name: '',
    lastname: '',
    second_lastname: '',
    status: '',
    filter:false,
  }



  /*
  handlePageEvent(e: PageEvent) {
    this.pageEvent = e;
    this.filters.length = e.length;
    this.filters.pageSize = e.pageSize;
    this.filters.pageIndex = e.pageIndex;
    console.log('handlePageEvent',e);
    
    this.getUsers()
  }
  */

  

  openDialogNewAgent(enterAnimationDuration: string, exitAnimationDuration: string): void {
    this.dialog.open(CreateUserDialogComponent, {
      data: {},
      width: '650px',
      height: '650px',
      enterAnimationDuration,
      exitAnimationDuration,
    }).afterClosed().subscribe(() => {
      this.getUsers()
    })
  }

  openDialogEditUser(enterAnimationDuration: string, exitAnimationDuration: string,id:number): void {
    this.dialog.open(EditUserDialogComponent, {
      data: {
        id:id
      },
      width: '650px',
      height: '650px',
      enterAnimationDuration,
      exitAnimationDuration,
    }).afterClosed().subscribe(() => {
      this.getUsers()
    })
  }
  
  getUsers(){

    this.filters.lastname = this.lastname.value!
    this.filters.second_lastname = this.second_lastname.value!
    this.filters.status = this.status_aux.value!
    

    this.userService.getUsers(this.filters)
      .subscribe((res:ResponseInterface) => {
          if(res.result){
            this.users = res.data            
          }
      })
  }

  applyFilters(){

    if (this.name.value != '' || this.lastname.value != '' || this.second_lastname.value != '' ||
    this.status_aux.value != '') {
      this.filters.name = this.name.value!
      this.filters.lastname = this.lastname.value!
      this.filters.second_lastname = this.second_lastname.value!
      this.filters.status = this.status_aux.value!
      this.filters.filter = true
    }else{
      this.filters.filter = false
    }


    this.userService.getUsers(this.filters)
      .subscribe((res:ResponseInterface) => {
        
        if(!res.error){
          this.users = res.data
        }
      })
  }

  deleteUser(id:number){

    Swal.fire({
      title: '¿Desea elimiar el usuario?',
      showDenyButton: true,
      showCancelButton: false,
      confirmButtonText: 'Si',
      denyButtonText: `No`,
      text:'Al eliminar el usuario se borraran los expedientes y pacintes asociados a el'
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        this.userService.deleteUser(id)
        .subscribe((res:ResponseInterface) => {
          
          if (res.result) {
            Swal.fire('Usuario eliminado','Usuario elimnado con exito','success')
              .then( () => {
                this.getUsers()
              })
          }
        })
      } else if (result.isDenied) {
        return
      }
    })

  }

}
