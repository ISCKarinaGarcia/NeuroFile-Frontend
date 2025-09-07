import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth/auth.service';
import { Response as ResponseInterface } from 'src/app/interfaces/response/response.interface';
import Swal from 'sweetalert2';
import { Router,ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-restore-password',
  templateUrl: './restore-password.component.html',
  styleUrls: ['./restore-password.component.css']
})
export class RestorePasswordComponent implements OnInit {

  constructor(private formBuilder:FormBuilder,private authService:AuthService,private router:Router,private activeRoute:ActivatedRoute){

  }

  ngOnInit(): void {
    //Get the user id form the params url
    this.activeRoute.paramMap.subscribe((res:any)=>{
      this.user_id = res.params.id      
    })
  }

  password = this.formBuilder.control('',[Validators.required,Validators.minLength(5)])
  password_confirmation = this.formBuilder.control('',[Validators.required,Validators.minLength(5)])
  user_id = 0

  restorePassword(){

    let data = {
      password: this.password.value
    }

    this.authService.restorePassword(data,this.user_id)
      .subscribe((res:ResponseInterface) => {        
        if (res.result) {
            Swal.fire('Contraseña cambiada','La contraseña fue cambiada con exito','success')
            .then( ()=>{
              this.router.navigate(['/auth/login'])
            } )
        }else if(res.error){
          Swal.fire('Error','Algo salio mal','error')
        }
      })
  }

  redirect(){
    this.router.navigate(['auth/login'])
  }

}
