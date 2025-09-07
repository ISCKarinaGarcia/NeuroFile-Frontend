import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import enviroment from 'src/app/enviroments/enviroment';
import { checkToken } from 'src/app/iterceptor/token/token.interceptor';
import { Response as ResponseInterface} from 'src/app/interfaces/response/response.interface';
import { ExpedientInterface } from 'src/app/interfaces/expedients/expedient.interface';
import { UsersFilters } from 'src/app/interfaces/users/users.filters.interface';

@Injectable({
  providedIn: 'root'
})
export class ExpedientsService {

  URI = enviroment.API_URL

  constructor(private httpClient: HttpClient) {



   }


   getExpedients(filtros:any,user_id:string){
      filtros as HttpParams
      return this.httpClient.get<ResponseInterface>(`${this.URI}expedients/${user_id}`,{params:filtros,context:checkToken()})
   }

   getExpedient(expedient_id:string){
    return this.httpClient.get<ResponseInterface>(`${this.URI}expedients/expedient/${expedient_id}`,{context:checkToken()})
 }

   createExpedient(data:any){
    return this.httpClient.post<ResponseInterface>(`${this.URI}expedients/`,data,{context:checkToken()})
 }

 deleteExpedient(id:number){
  return this.httpClient.delete<ResponseInterface>(`${this.URI}expedients/${id}`,{context:checkToken()})
}
}
