import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import  enviroment  from 'src/app/enviroments/enviroment';
import { checkToken } from 'src/app/iterceptor/token/token.interceptor';
import { Response } from 'src/app/interfaces/response/response.interface';
import { Dates } from 'src/app/interfaces/dates/dates.interface';
@Injectable({
  providedIn: 'root'
})
export class DatesService {

  URI = enviroment.API_URL
  constructor(private httpClient:HttpClient) { }

  getDates(filters:any,expedient_id:string){
    filters as HttpParams
    return this.httpClient.get<Response>(`${this.URI}dates/${expedient_id}`,{params:filters,context:checkToken()})
  }
  
  cancelDate(date_id:number,data:{}){
    return this.httpClient.put<Response>(`${this.URI}dates/cancel/${date_id}`,data,{context:checkToken()})
  }

  confirmDate(date_id:number,data:{}){
    return this.httpClient.put<Response>(`${this.URI}dates/confirm/${date_id}`,data,{context:checkToken()})
  }

  deleteDate(date_id:number){
    return this.httpClient.delete<Response>(`${this.URI}dates/delete/${date_id}`,{context:checkToken()})
  }

  createDate(date:Dates,expedient_id:string){
    return this.httpClient.post<Response>(`${this.URI}dates/create/${expedient_id}`,date,{context:checkToken()})
  }
  



}
