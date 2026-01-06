// src/app/layouts/user-layout/user-layout.component.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { SharedModule } from '../../shared/shared.module';

/**
 * User Layout Component
 * Layout for authenticated user dashboard
 * Features: Navbar + Sidebar + Content Area
 */
@Component({
  selector: 'app-user-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatSidenavModule,
    SharedModule
  ],
  templateUrl: './user-layout.component.html',
  styleUrls: ['./user-layout.component.scss']
})
export class UserLayoutComponent {
  sidenavOpened = true;

  toggleSidebar(): void {
    this.sidenavOpened = !this.sidenavOpened;
  }
}
