import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { SharedModule } from '../../shared/shared.module';

/**
 * Admin Layout Component
 * Layout for admin dashboard
 * Features: Navbar + Admin Sidebar + Content Area
 */
@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatSidenavModule,
    SharedModule
  ],
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.scss']
})
export class AdminLayoutComponent {
  sidenavOpened = true;

  toggleSidebar(): void {
    this.sidenavOpened = !this.sidenavOpened;
  }
}
