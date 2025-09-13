import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { client } from '../model/class/client';
import { ApiResponseModel } from '../model/interface/role';
import { Constant } from '../constant/constant';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  httpClient = inject(HttpClient);

  getAllClients(): Observable<ApiResponseModel> {
    return this.httpClient.get<ApiResponseModel>(Constant.API_METHOD.CLIENT.GET_ALL);
  }

  addUpdateClient(object:client) : Observable<ApiResponseModel> {
    return this.httpClient.post<ApiResponseModel>(Constant.API_METHOD.CLIENT.ADD_UPDATE, object);
  }

  deleteClientById(id:number): Observable<ApiResponseModel> {
    return this.httpClient.delete<ApiResponseModel>(Constant.API_METHOD.CLIENT.DELETE+id);
  }

  getAllEmployees(): Observable<ApiResponseModel> {
    return this.httpClient.get<ApiResponseModel>(Constant.API_METHOD.EMPLOYEE.GET_ALL);
  }

  getAllUsers() {
    return this.httpClient.get('https://jsonplaceholder.typicode.com/users');
  }
}
