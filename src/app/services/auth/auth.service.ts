import { Injectable } from '@angular/core';
import  enviroment  from 'src/app/enviroments/enviroment';
import { HttpClient } from '@angular/common/http';
import { Response as ResponseInterface } from 'src/app/interfaces/response/response.interface'
import { TokenService } from '../token/token.service';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class AuthService {

  apiUrl = enviroment.API_URL;

  constructor(private http:HttpClient,private tokenService:TokenService) { }

  login(email:string,password:string){
    return this.http.post(`${this.apiUrl}auth/login`,{
      email,
      password
    })
    .pipe(
      tap((response:any) => {        
        this.tokenService.saveToken(response.data.token)
      })
    )
  }

  logout(){
    this.tokenService.removeToken();
    enviroment.user =  null
  }
  
  verifyUserExist(email:string){
    let data = {
      email: email
    }
    return this.http.post<ResponseInterface>(`${this.apiUrl}auth/verify-user`,data)
  }

  restorePassword(data:any,user_id:number){
    return this.http.post<ResponseInterface>(`${this.apiUrl}auth/set-password/${user_id}`,data)
  }

}