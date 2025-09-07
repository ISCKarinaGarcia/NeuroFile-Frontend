import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpParamsOptions } from '@angular/common/http';
import  enviroment  from 'src/app/enviroments/enviroment';
import { Response as ResponseInterface } from 'src/app/interfaces/response/response.interface';
import { UsersFilters as UsersFiltersInterface } from 'src/app/interfaces/users/users.filters.interface';
import { Users } from 'src/app/interfaces/users/users.interface';
import { checkToken } from 'src/app/iterceptor/token/token.interceptor';
@Injectable({
  providedIn: 'root'
})
export class UsersService {

  constructor(private httpClient:HttpClient) { 
  }

  URI = enviroment.API_URL

  getUsers(filters:any){
    filters as HttpParams    
    return this.httpClient.get<ResponseInterface>(`${this.URI}usuarios`,{context: checkToken(),params:filters})
  }

  getUser(id:number){
    return this.httpClient.get<ResponseInterface>(`${this.URI}usuarios/${id}`,{context: checkToken()})
  }

  createUser(user:Users){
    return this.httpClient.post<ResponseInterface>(`${this.URI}usuarios`,user,{context: checkToken()})
  }

  updateUser(user:Users,id:number){
    return this.httpClient.put<ResponseInterface>(`${this.URI}usuarios/${id}`,user,{context: checkToken()})
  }

  deleteUser(id:number){
    return this.httpClient.delete<ResponseInterface>(`${this.URI}usuarios/${id}`,{context: checkToken()})
  }

}
