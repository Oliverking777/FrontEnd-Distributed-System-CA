import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpEventType } from '@angular/common/http';
import { SharedModule } from '../../../../shared/shared.module';
import { FileService } from '../../../../core/services/file.service';
import { NotificationService } from '../../../../core/services/notification.service';

interface UploadingFile {
  file: File;
  progress: number;
  status: 'uploading' | 'completed' | 'failed';
  error?: string;
}

/**
 * Upload Component
 * File upload with drag and drop
 */
@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.css']
})
export class UploadComponent {
  uploadingFiles: UploadingFile[] = [];
  maxFileSize = 100 * 1024 * 1024; // 100MB

  constructor(
    private fileService: FileService,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  onFilesDropped(fileList: FileList): void {
    this.handleFiles(fileList);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.handleFiles(input.files);
    }
  }

  private handleFiles(fileList: FileList): void {
    const files = Array.from(fileList);

    for (const file of files) {
      if (file.size > this.maxFileSize) {
        this.notificationService.error(
          `File "${file.name}" exceeds maximum size of 100MB`
        );
        continue;
      }

      const uploadingFile: UploadingFile = {
        file,
        progress: 0,
        status: 'uploading'
      };

      this.uploadingFiles.push(uploadingFile);
      this.uploadFile(uploadingFile);
    }
  }

  private uploadFile(uploadingFile: UploadingFile): void {
    this.fileService.uploadFile(uploadingFile.file).subscribe({
      next: (event) => {
        if (event.type === HttpEventType.UploadProgress) {
          if (event.total) {
            uploadingFile.progress = Math.round((100 * event.loaded) / event.total);
          }
        } else if (event.type === HttpEventType.Response) {
          uploadingFile.status = 'completed';
          uploadingFile.progress = 100;
          this.notificationService.success(
            `File "${uploadingFile.file.name}" uploaded successfully`
          );
        }
      },
      error: (error) => {
        uploadingFile.status = 'failed';
        uploadingFile.error = error?.error?.message || 'Upload failed';
        this.notificationService.error(
          `Failed to upload "${uploadingFile.file.name}"`
        );
      }
    });
  }

  removeFile(uploadingFile: UploadingFile): void {
    const index = this.uploadingFiles.indexOf(uploadingFile);
    if (index > -1) {
      this.uploadingFiles.splice(index, 1);
    }
  }

  retryUpload(uploadingFile: UploadingFile): void {
    uploadingFile.progress = 0;
    uploadingFile.status = 'uploading';
    uploadingFile.error = undefined;
    this.uploadFile(uploadingFile);
  }

  clearCompleted(): void {
    this.uploadingFiles = this.uploadingFiles.filter(
      file => file.status !== 'completed'
    );
  }

  viewMyFiles(): void {
    this.router.navigate(['/dashboard/files']);
  }

  getFileIcon(file: File): string {
    return this.fileService.getFileIcon(file.type);
  }

  getFileColor(file: File): string {
    return this.fileService.getFileColor(file.type);
  }

  formatBytes(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  }
  hasCompletedFiles(): boolean {
  return this.uploadingFiles.some(f => f.status === 'completed');
}
}
