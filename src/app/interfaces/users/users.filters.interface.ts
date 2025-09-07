import { HttpParams } from "@angular/common/http"
import { Paginator } from "../paginator/paginator.interface"

export interface UsersFilters {
    name: string
    lastname: string,
    second_lastname: string
    status: string,
    filter:boolean
  
}