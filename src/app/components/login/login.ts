import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login implements OnInit {
  ngOnInit(): void {

    var loggedInUser = localStorage.getItem('loggedInUser');

    if(loggedInUser) {
      this.router.navigateByUrl('master');
    }
  }

  
  loginObj: any = {
    email: '',
    password:''
  };

  router = inject(Router);

  onLogin() {
    if (this.loginObj.email == 'admin@gmail.com' && this.loginObj.password == '112233') {
      this.router.navigateByUrl('master');
      localStorage.setItem('loggedInUser', this.loginObj.email);
    } 
    else {
      alert('Invalid credentials provided');
    }
  }
}
