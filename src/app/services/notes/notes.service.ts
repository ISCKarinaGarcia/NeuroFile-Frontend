import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Response } from 'src/app/interfaces/response/response.interface';
import  enviroment  from 'src/app/enviroments/enviroment';
import { checkToken } from 'src/app/iterceptor/token/token.interceptor';
import { Note } from 'src/app/interfaces/notes/note';
@Injectable({
  providedIn: 'root'
})
export class NotesService {


  URI = enviroment.API_URL

  constructor(
    private httpClient:HttpClient,
  ) { }


  getNotes(expedient_id:string,filters:any){
    filters as HttpParams
    return this.httpClient.get<Response>(`${this.URI}notes/${expedient_id}`,{context:checkToken(),params:filters})
  }

  deleteNote(note_id:string){
    return this.httpClient.delete<Response>(`${this.URI}notes/${note_id}`,{context:checkToken()})
  }

  getNote(note_id:string){
    return this.httpClient.get<Response>(`${this.URI}notes/view/${note_id}`,{context:checkToken()})
  }

  createNote(note:Note,expedient_id:string){
    return this.httpClient.post<Response>(`${this.URI}notes/${expedient_id}`,note,{context:checkToken()})
  }
}
