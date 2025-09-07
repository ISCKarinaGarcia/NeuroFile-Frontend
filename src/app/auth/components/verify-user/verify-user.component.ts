import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth/auth.service';
import { Response as ResponseInterface } from 'src/app/interfaces/response/response.interface';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Component({
  selector: 'app-verify-user',
  templateUrl: './verify-user.component.html',
  styleUrls: ['./verify-user.component.css']
})
export class VerifyUserComponent {

  constructor(private formBuilder:FormBuilder,private authService:AuthService,private router:Router){

  }

  email = this.formBuilder.control('',[Validators.required,Validators.email,Validators.maxLength(50)])

  verifyUser(){
    this.authService.verifyUserExist(this.email.value!)
      .subscribe((res:ResponseInterface) => {        
        if (res.result) {
            this.router.navigate(['/auth/restore-password',res.data.id])
        }
        if (res.error && res.message == 'Usuario inactivo') {
          Swal.fire('Error','El usuario esta inactivo','error')
        }

        if (!res.result) {
          Swal.fire('Error','Usuario no registrado','error')
        }

        if (res.error) {
          Swal.fire('Error','Algo salio mal al tratar de verificar el usuario','error')
        }
      })
  }

  redirect(){
    this.router.navigate(['auth/login'])
  }
}

