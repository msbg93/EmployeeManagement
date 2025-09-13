import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiResponseModel } from '../model/interface/role';
import { Observable } from 'rxjs';
import { Constant } from '../constant/constant';

@Injectable({
  providedIn: 'root'
})
export class ClientProjectService {

  httpClient = inject(HttpClient);
  
    addUpdateClientProject(obj: any): Observable<ApiResponseModel> {
    return this.httpClient.post<ApiResponseModel>(Constant.API_METHOD.CLIENT_PROEJCT.ADD_UPDATE, obj);
  }

  getAllClientProjects(): Observable<ApiResponseModel> {
    return this.httpClient.get<ApiResponseModel>(Constant.API_METHOD.CLIENT_PROEJCT.GET_ALL);
  }
}
