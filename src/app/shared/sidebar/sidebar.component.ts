import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../core/services/auth.service';

interface MenuItem {
  icon: string;
  label: string;
  route: string;
  adminOnly?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
 imports: [         // Add imports array
    CommonModule,
    RouterModule,
    MatListModule,
    MatIconModule,
    MatDividerModule
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css' 
})
export class SidebarComponent implements OnInit {
  @Input() isOpen: boolean = true;

  isAdmin: boolean = false;

  userMenuItems: MenuItem[] = [
    { icon: 'dashboard', label: 'Dashboard', route: '/dashboard' },
    { icon: 'folder', label: 'My Files', route: '/dashboard/files' },
    { icon: 'cloud_upload', label: 'Upload', route: '/dashboard/upload' },
    { icon: 'person', label: 'Profile', route: '/dashboard/profile' },
    { icon: 'settings', label: 'Settings', route: '/dashboard/settings' }
  ];

  adminMenuItems: MenuItem[] = [
    { icon: 'admin_panel_settings', label: 'Admin Dashboard', route: '/admin', adminOnly: true },
    { icon: 'people', label: 'Users', route: '/admin/users', adminOnly: true },
    { icon: 'insert_drive_file', label: 'Files', route: '/admin/files', adminOnly: true },
    { icon: 'storage', label: 'Nodes', route: '/admin/nodes', adminOnly: true },
    { icon: 'analytics', label: 'Statistics', route: '/admin/stats', adminOnly: true },
    { icon: 'assessment', label: 'Reports', route: '/admin/reports', adminOnly: true }
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();
  }

  isActive(route: string): boolean {
    return this.router.url === route;
  }

  navigate(route: string): void {
    this.router.navigate([route]);
  }
}
