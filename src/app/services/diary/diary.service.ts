import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import  enviroment from 'src/app/enviroments/enviroment';
import { UserDataService } from '../user-data/user-data.service';
import { checkToken } from 'src/app/iterceptor/token/token.interceptor';
@Injectable({
  providedIn: 'root'
})
export class DiaryService {


  URI = enviroment.API_URL
  user_id =  this.userDataService.getUserData().id


  constructor(
    private httpClient:HttpClient,
    private userDataService:UserDataService
  ) { }

  getDates(filters:any){
    filters as HttpParams
    return this.httpClient.get(`${this.URI}agend/${this.user_id}`,{context:checkToken(),params:filters})
    
  }

  confirmaAsistence(id:number,data){
    return this.httpClient.put(`${this.URI}agend/asistence/confirm/${id}`,data,{context:checkToken()})
  }

  confirmaLack(id:number,data){
    return this.httpClient.put(`${this.URI}agend/asistence/confirm/${id}`,data,{context:checkToken()})

  }
}
