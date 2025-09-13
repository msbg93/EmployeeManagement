import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ClientService } from '../../services/client-service';
import { ApiResponseModel, Employee as EmployeeModel, ClientProject as ClientProjectModel } from '../../model/interface/role';
import { client as ClientModel } from '../../model/class/client';
import { ClientProjectService } from '../../services/client-project-service';
import { DatePipe } from '@angular/common';
import { AlertComponent } from "../../resuableComponents/alert-component/alert-component";
import { MyButtonComponent } from "../../resuableComponents/my-button-component/my-button-component";

@Component({
  selector: 'app-client-project',
  imports: [ReactiveFormsModule, DatePipe, AlertComponent, MyButtonComponent],
  templateUrl: './client-project.html',
  styleUrl: './client-project.css'
})
export class ClientProject implements OnInit {
  
  clientService = inject(ClientService);
  clientProjectService = inject(ClientProjectService);

  employeeList: EmployeeModel[] = [];
  clientList: ClientModel[] = [];

  projectList = signal<ClientProjectModel[]>([]);

  ngOnInit(): void {
    this.getAllEmployees();
    this.getAllClients();
    this.getAllClientProject();
  }

  projectForm: FormGroup = new FormGroup({
    clientProjectId: new FormControl(0),
    projectName: new FormControl(""),
    startDate: new FormControl(""),
    expectedEndDate: new FormControl(""),
    leadByEmpId: new FormControl(0),
    completedDate: new FormControl(""),
    contactPerson: new FormControl("", [Validators.required, Validators.minLength(4)]),
    contactPersonContactNo: new FormControl(""),
    totalEmpWorking: new FormControl(0),
    projectCost: new FormControl(0),
    projectDetails: new FormControl(""),
    contactPersonEmailId: new FormControl(""),
    clientId: new FormControl(0)
  })

  getAllEmployees() {
    this.clientService.getAllEmployees().subscribe((res: ApiResponseModel)=> {
      this.employeeList = res.data;
    })
  }

  getAllClients() {
    this.clientService.getAllClients().subscribe((res: ApiResponseModel)=> {
      this.clientList = res.data;
    })
  }

  onSaveProject() {
    var formValue = this.projectForm.value;
    debugger;
    this.clientProjectService.addUpdateClientProject(formValue).subscribe((res: ApiResponseModel)=> {
      if (res.result) {
        alert('Client Project Saved Successfully');
      }
      else {
        alert(res.message);
      }
    })
  }

  getAllClientProject() {
    this.clientProjectService.getAllClientProjects().subscribe((res: ApiResponseModel)=> {
      this.projectList.set(res.data);
    })
  }
}
