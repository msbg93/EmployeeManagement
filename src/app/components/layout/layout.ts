import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [RouterLink, RouterOutlet, RouterLinkActive],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout implements OnInit {
  ngOnInit(): void {
    var loggedInUser = localStorage.getItem('loggedInUser');

    if(loggedInUser == null) {
      this.router.navigateByUrl('login');
    }
  }

  router = inject(Router)

  onLogOff() {
    localStorage.removeItem('loggedInUser');
    this.router.navigateByUrl('login');
  }
}
