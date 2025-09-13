import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponseModel } from '../model/interface/role';

@Injectable({
  providedIn: 'root'
})
export class Master {

  http = inject(HttpClient); 

  getDesignations():Observable<ApiResponseModel> {
    return this.http.get<ApiResponseModel>("/api/ClientStrive/GetAllDesignation")
  }
}
