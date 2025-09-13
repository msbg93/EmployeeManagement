import { Component, inject, Inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Roles } from './components/roles/roles';
import { Master } from './components/master/master';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('EmployeeManagement');

  router = inject(Router);

  ngOnInit(): void {
    window.addEventListener('storage', (event) => {
      console.log('storage event fired');
      if (event.key === 'loggedInUser' && event.newValue === null)
        this.router.navigateByUrl('login');
    });
  }
}
