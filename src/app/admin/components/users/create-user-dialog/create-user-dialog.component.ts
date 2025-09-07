import { Component,Inject} from '@angular/core';
import { FormArray, FormBuilder, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Response as ResponseInterface } from 'src/app/interfaces/response/response.interface';
import { Users } from 'src/app/interfaces/users/users.interface';
import { UsersService } from 'src/app/services/users/users.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-create-user-dialog',
  templateUrl: './create-user-dialog.component.html',
  styleUrls: ['./create-user-dialog.component.css']
})
export class CreateUserDialogComponent {

  constructor(
    private formBuilder:FormBuilder,
    public dialogRef: MatDialogRef<CreateUserDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private userService:UsersService
    ){


  }


  user = this.formBuilder.group({
    name:this.formBuilder.control('',[Validators.required,Validators.maxLength(60)]),
    lastname: this.formBuilder.control('',[Validators.required,Validators.maxLength(60)]),
    second_lastname: this.formBuilder.control('',[Validators.required,Validators.maxLength(60)]),
    rol: this.formBuilder.control('',[Validators.required,Validators.maxLength(60)]),
    email: this.formBuilder.control('',[Validators.required,Validators.maxLength(60),Validators.email,Validators.pattern("[a-z0-9.@_]*")]),
    password: this.formBuilder.control('',[Validators.required,Validators.minLength(5)]),

  })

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


  register(){
    let user:Users = {
      name: this.user.controls.name.value!,
      lastname: this.user.controls.lastname.value!,
      second_lastname: this.user.controls.second_lastname.value!,
      rol: this.user.controls.rol.value!,
      password: this.user.controls.password.value!,
      email: this.user.controls.email.value!,
      status: 1
    }

    this.userService.createUser(user)
      .subscribe((res:ResponseInterface) => {
        if (res.result) {
            Swal.fire('Usuario registrado','Se registro el usuario con exito','success')
              .then(() => {
                this.cancelar()
              })
        }

        if(!res.result && res.message == 'Agent already exist'){
          Swal.fire('Error','Ya existe un usuario con éste correo','error')
        }
      })
  }

  cancelar(){
    this.dialogRef.close()    
  }



}
