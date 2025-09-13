import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Master } from '../../services/master';
import { ApiResponseModel, IDesignation } from '../../model/interface/role';

@Component({
  selector: 'app-designations',
  imports: [],
  templateUrl: './designations.html',
  styleUrl: './designations.css'
})
export class Designations implements OnInit {

  designationList: IDesignation[] = [];
  masterService = inject(Master);
  isLoader: boolean = true;
  cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.masterService.getDesignations().subscribe((result: ApiResponseModel) => {
      this.designationList = result.data;
      this.isLoader = false;
      this.cdr.detectChanges();
    }, error => {
      console.log(error);
      alert('An error occured')
      this.isLoader = false;
    })
  }


}
