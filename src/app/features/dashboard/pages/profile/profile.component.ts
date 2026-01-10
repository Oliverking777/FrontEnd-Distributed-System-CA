import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { UserService } from '../../../../core/services/user.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { UserProfileResponse } from '../../../../core/models/user.model';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

/**
 * Profile Component
 * Display user profile information and statistics
 */
@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterModule, SharedModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  userProfile?: UserProfileResponse;
  isLoading = true;

  activityData = [
    { icon: 'upload_file', label: 'Uploads Today', value: 0 },
    { icon: 'download', label: 'Downloads Today', value: 0 },
    { icon: 'folder_open', label: 'Active Files', value: 0 },
    { icon: 'delete', label: 'Deleted Files', value: 0 }
  ];

  constructor(
    private userService: UserService,
    private notificationService: NotificationService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.loadUserProfile();
  }

  loadUserProfile(): void {
    this.userService.getProfile().subscribe({
      next: (profile) => {
        this.userProfile = profile;
        this.updateActivityData(profile);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Failed to load user profile:', error);
        this.notificationService.error('Failed to load profile');
        this.isLoading = false;
      }
    });
  }

  updateActivityData(profile: UserProfileResponse): void {
    this.activityData = [
      { icon: 'upload_file', label: 'Total Uploads', value: profile.statistics.totalUploads },
      { icon: 'download', label: 'Total Downloads', value: profile.statistics.totalDownloads },
      { icon: 'folder_open', label: 'Active Files', value: profile.statistics.activeFiles },
      { icon: 'delete', label: 'Deleted Files', value: profile.statistics.deletedFiles }
    ];
  }

  getRoleBadgeColor(): string {
    return this.userProfile?.role === 'ADMIN' ? 'warn' : 'primary';
  }

  getAccountStatusColor(): string {
    return this.userProfile?.isActive ? '#4caf50' : '#f44336';
  }

  getAccountStatusText(): string {
    return this.userProfile?.isActive ? 'Active' : 'Inactive';
  }

  getStatIconSvg(iconName: string): SafeHtml {
    let svgPath = '';

    switch (iconName) {
      case 'upload_file':
        svgPath = '<path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11zM8 15.01l1.41 1.41L11 14.84V19h2v-4.16l1.59 1.59L16 15.01 12.01 11z"/>';
        break;
      case 'download':
        svgPath = '<path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>';
        break;
      case 'folder_open':
        svgPath = '<path d="M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10z"/>';
        break;
      case 'delete':
        svgPath = '<path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>';
        break;
      default:
        svgPath = '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>';
    }

    return this.sanitizer.bypassSecurityTrustHtml(svgPath);
  }

  formatDate(date: Date | null): string {
    if (!date) return 'Never';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
