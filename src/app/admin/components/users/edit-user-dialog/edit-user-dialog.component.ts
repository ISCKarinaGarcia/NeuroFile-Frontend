import { Component,Inject, OnInit} from '@angular/core';
import { FormArray, FormBuilder, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Response as ResponseInterface } from 'src/app/interfaces/response/response.interface';
import { Users } from 'src/app/interfaces/users/users.interface';
import { UsersService } from 'src/app/services/users/users.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-edit-user-dialog',
  templateUrl: './edit-user-dialog.component.html',
  styleUrls: ['./edit-user-dialog.component.css']
})
export class EditUserDialogComponent implements OnInit {
  constructor(
    private formBuilder:FormBuilder,
    public dialogRef: MatDialogRef<EditUserDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private userService:UsersService
    ){


  }
  ngOnInit(): void {
    this.getUserInfo()
  }


  user = this.formBuilder.group({
    name:this.formBuilder.control('',[Validators.required,Validators.maxLength(60)]),
    lastname: this.formBuilder.control('',[Validators.required,Validators.maxLength(60)]),
    second_lastname: this.formBuilder.control('',[Validators.required,Validators.maxLength(60)]),
    rol: this.formBuilder.control('',[Validators.required,Validators.maxLength(60)]),
    email: this.formBuilder.control('',[Validators.required,Validators.maxLength(60),Validators.email,Validators.pattern("[a-z0-9.@_]*")]),
    status: this.formBuilder.control(0,[]),
    password: this.formBuilder.control('',[]),


  })

  user_id = this.data.id

  roles= [
    {
      description:'Administrador',
      value:'Administrador'
    },
    {
      description:'Superusuario',
      value:'Superusuario'
    }
  ]

  status_options= [
    {
      description:'Activo',
      value:1
    },
    {
      description:'Inactivo',
      value:0
    }
  ]


  update(){
    let user:Users = {
      name: this.user.controls.name.value!,
      lastname: this.user.controls.lastname.value!,
      second_lastname: this.user.controls.second_lastname.value!,
      rol: this.user.controls.rol.value!,
      email: this.user.controls.email.value!,
      status: this.user.controls.status.value!,
      password: this.user.controls.password.value!
    }

  
    

    this.userService.updateUser(user,this.user_id)
      .subscribe((res:ResponseInterface) => {
        
        if (res.result) {
            Swal.fire('Usuario actualizado','Se actualizo el usuario con exito','success')
              .then(() => {
                this.cancelar()
              })
        }
      })
  }

  cancelar(){
    this.dialogRef.close()    
  }

  getUserInfo(){
    this.userService.getUser(this.user_id)
      .subscribe((res:ResponseInterface) => {
        
        if (res.result) {
          this.user.controls.name.setValue(res.data[0].nombre)
          this.user.controls.lastname.setValue(res.data[0].apellido_paterno)
          this.user.controls.second_lastname.setValue(res.data[0].apellido_materno)  
          this.user.controls.email.setValue(res.data[0].correo) 
          this.user.controls.rol.setValue(res.data[0].rol) 
          this.user.controls.status.setValue(res.data[0].estatus) 
          this.user.controls.password.setValue(res.data[0].password) 

        }
      })
  }

  evaluate(){
    
  }
}
