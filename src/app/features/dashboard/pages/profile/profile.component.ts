import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { UserService } from '../../../../core/services/user.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { UserProfileResponse } from '../../../../core/models/user.model';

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
    private notificationService: NotificationService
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
