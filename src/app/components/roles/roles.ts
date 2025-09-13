import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiResponseModel, IRole } from '../../model/interface/role';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-roles',    
  imports: [FormsModule, CommonModule],
  templateUrl: './roles.html',
  styleUrl: './roles.css'
})
export class Roles implements OnInit {
  
   roleList: IRole[] = [];
  http  = inject(HttpClient);
  cdr = inject(ChangeDetectorRef);

  //Old style dependency injection
// constructor(private http: HttpClient){

// }

  ngOnInit(): void {
    this.getAllRoles();
  }

  getAllRoles() {
    this.http.get<ApiResponseModel>('/api/ClientStrive/GetAllRoles').subscribe(result => {
      this.roleList = result.data;
      this.cdr.detectChanges();
    }); 
  }

  // projectName: string = "Project for Employee Management";  
  // angularVersion: string = "Version 20 - Latest in 2025";
  // inputType: string  = "button";
  // ddlCity: string ='';

  // showWelcomeAlert() {
  //   alert('Welcome to Angular 20');
  // }

  // showMessage(message: string) {
  //   alert(message);
  // }
}
