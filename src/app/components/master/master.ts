import { Component } from '@angular/core';
import { Roles } from "../roles/roles";
import { Designations } from "../designations/designations";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-master',
  imports: [Roles, Designations, CommonModule],
  templateUrl: './master.html',
  styleUrl: './master.css'
})
export class Master {
  currentComponent: string = "Roles";

  changeTab(tabName: string) {
    this.currentComponent = tabName;
  }
}
