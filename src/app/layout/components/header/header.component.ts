import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog'
import { filter } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    DialogModule
  ],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {

  title = '';

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) { }

  ngOnInit(): void {
    // ✅ Set title on initial load (page refresh)
    this.title = this.getRouteTitle();

    // ✅ Update title on every navigation
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.title = this.getRouteTitle();
      });
  }

  private getRouteTitle(): string {
    let route = this.activatedRoute;

    while (route.firstChild) {
      route = route.firstChild;
    }

    return route.snapshot.data['title'] ?? '';
  }

  logout(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  openProfile(): void {
    this.showProfile = true;
  }

  showProfile = false;

  user = {
    name: 'Juber Mulla',
    role: 'ADMIN',
    email: 'jubermulla@gmail.com'
  };


}

// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Router } from '@angular/router';

// import { ButtonModule } from 'primeng/button';
// import { DialogModule } from 'primeng/dialog';

// @Component({
//   selector: 'app-header',
//   standalone: true,
//   imports: [
//     CommonModule,
//     ButtonModule,
//     DialogModule
//   ],
//   templateUrl: './header.component.html',
//   styleUrls: ['./header.component.scss']
// })
// export class HeaderComponent {

//   title = 'Dashboard';
//   showProfile = false;

//   // 🔐 Mock logged-in user (replace later with AuthService)
//   user = {
//     name: 'Juber Mulla',
//     role: 'ADMIN',
//     email: 'jubermulla@gmail.com'
//   };

//   constructor(private router: Router) {}

//   /* ===============================
//      PROFILE POPUP
//   ================================ */

//   openProfile(): void {
//     this.showProfile = true;
//   }

//   /* ===============================
//      LOGOUT
//   ================================ */

//   logout(): void {
//     localStorage.clear();
//     this.router.navigate(['/login']);
//   }
// }

