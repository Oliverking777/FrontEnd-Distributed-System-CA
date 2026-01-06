import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { UserService } from '../../../../core/services/user.service';
import { FileService } from '../../../../core/services/file.service';
import { UserProfileResponse } from '../../../../core/models/user.model';
import { FileListItemResponse } from '../../../../core/models/file.model';
import { PageResponse } from '../../../../core/models/common.mode';

/**
 * Overview Component
 * Dashboard home page with statistics and recent files
 */
@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule, RouterModule, SharedModule],
  templateUrl: './overview.component.html',
  styleUrls: ['./overview.component.css']
})
export class OverviewComponent implements OnInit {
  userProfile?: UserProfileResponse;
  recentFiles: FileListItemResponse[] = [];
  isLoading = true;

  quickActions = [
    { icon: 'cloud_upload', label: 'Upload File', route: '/dashboard/upload', color: '#2196f3' },
    { icon: 'folder', label: 'My Files', route: '/dashboard/files', color: '#4caf50' },
    { icon: 'person', label: 'Profile', route: '/dashboard/profile', color: '#ff9800' },
    { icon: 'settings', label: 'Settings', route: '/dashboard/settings', color: '#9c27b0' }
  ];

  constructor(
    private userService: UserService,
    private fileService: FileService
  ) {}

  ngOnInit(): void {
    this.loadUserProfile();
    this.loadRecentFiles();
  }

  loadUserProfile(): void {
    this.userService.getProfile().subscribe({
      next: (profile) => {
        this.userProfile = profile;
      },
      error: (error) => {
        console.error('Failed to load user profile:', error);
      }
    });
  }

  loadRecentFiles(): void {
    this.fileService.listFiles(0, 5, 'uploadedAt', 'DESC').subscribe({
      next: (response: PageResponse<FileListItemResponse>) => {
        this.recentFiles = response.content;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Failed to load recent files:', error);
        this.isLoading = false;
      }
    });
  }

  onDownloadFile(file: FileListItemResponse): void {
    this.fileService.downloadFile(file.id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = file.fileName;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: (error) => {
        console.error('Failed to download file:', error);
      }
    });
  }
}
