import { ChangeDetectorRef, Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { client as ClientModel } from '../../model/class/client';
import { ClientService } from '../../services/client-service';
import { AsyncPipe, DatePipe, JsonPipe, UpperCasePipe } from '@angular/common';
import { Observable } from 'rxjs';
import { AlertComponent } from "../../resuableComponents/alert-component/alert-component";
import { MyButtonComponent } from "../../resuableComponents/my-button-component/my-button-component";

@Component({
  selector: 'app-client',
  imports: [FormsModule, UpperCasePipe, DatePipe, JsonPipe, AsyncPipe, AlertComponent, MyButtonComponent],
  templateUrl: './client.html',
  styleUrl: './client.css'
})
export class Client implements OnInit {

  clientObj: ClientModel = new ClientModel();
  clientList: ClientModel[] = [];
  cdr = inject(ChangeDetectorRef);
  clientService = inject(ClientService);
  currentDate: Date = new Date();

  myName = signal("Angular 20");

  userList$: Observable<any> = new Observable<any>;

  ngOnInit(): void {
    this.getAllClients();
    this.userList$ = this.clientService.getAllUsers();
  }

  getAllClients() {
    this.clientService.getAllClients().subscribe((result => {
      this.clientList = result.data;
      this.cdr.detectChanges();
    }));
  }

  onSaveClient(data: string) {
    this.clientService.addUpdateClient(this.clientObj).subscribe((result => {
      if(result.result) {
        alert('Client saved successfully');
        this.getAllClients();
      }
      else {
        alert(result.message);
      }
    }))
  }

  onDelete(clientId: number) {
    var isDelete = confirm("Are you sure to delete the client");

    if (!isDelete)
      return;

    this.clientService.deleteClientById(clientId).subscribe((result => {
      if (result.result) {
        alert('Client deleted successfully');
        this.getAllClients();
      }
      else {
        alert(result.message);
      }
    }))
  }

  onEdit(data: ClientModel) {
    this.clientObj = data;
  }

  changeMyName() {
    this.myName.set("React JS");
  }
}
