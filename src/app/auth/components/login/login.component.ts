import { Component } from '@angular/core';
import { FormBuilder,Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth/auth.service';
import { TokenService } from 'src/app/services/token/token.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2'
import { UserDataService } from 'src/app/services/user-data/user-data.service';
import { Response as ResponseInterface} from 'src/app/interfaces/response/response.interface';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})

export class LoginComponent {

  constructor (private fb:FormBuilder,private authService:AuthService,private router:Router, private tokenService:TokenService,private userDataService:UserDataService) {

  }

  status: 'init' | 'loading' | 'success' | 'failed' = 'init';

  user = this.fb.group({
    email: this.fb.control('',[Validators.required,Validators.email,Validators.pattern("[a-z0-9._@]*")]),
    password: this.fb.control('',[Validators.required,Validators.minLength(5)])
  })

  resetForm(){
    this.user.controls.email.setValue('');
    this.user.controls.password.setValue('')
  }

  login(){
    
    let email = this.user.controls.email.value!;
    let password = this.user.controls.password.value!
    this.authService.login(email,password)
      .subscribe({
        next: (res) => {
                    
          if (res.data == 'ERROR-USER_DESACTIVATED') {
            Swal.fire('Cuenta desactivada','Su cuenta a sido desactivada, comuniquese con el administrador','error')
            return
          }

          if (res.message == 'Password incorrect') {
            Swal.fire('Error','Correo o contraseña invalidos','error')
            return
          }

          if (res.message == 'User not found') {
            Swal.fire('Error','Usuario no registrado','error')
            return
          }
          

          this.status = 'success'
          this.userDataService.setUserData(res.data.user)
          this.router.navigate(['/admin']);
          
        },error: (response:any) => {          
          this.status = 'failed';
          Swal.fire({
            icon: 'error',
            title: 'Usuario o contraseña invalidos!',
            showConfirmButton: true,
            timer: 3000
          })

        }
      });
  }



}

