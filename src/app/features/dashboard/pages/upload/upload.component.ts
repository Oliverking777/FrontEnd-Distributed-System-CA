import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpEventType } from '@angular/common/http';
import { SharedModule } from '../../../../shared/shared.module';
import { FileService } from '../../../../core/services/file.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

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
    private router: Router,
    private sanitizer: DomSanitizer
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

  getFileIconSvg(file: File): SafeHtml {
    const type = file.type;
    let svgPath = '';

    if (type.includes('pdf')) {
      svgPath = '<path d="M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8.5 7.5c0 .83-.67 1.5-1.5 1.5H9v2H7.5V7H10c.83 0 1.5.67 1.5 1.5v1zm5 2c0 .83-.67 1.5-1.5 1.5h-2.5V7H15c.83 0 1.5.67 1.5 1.5v3zm4-3H19v1h1.5V11H19v2h-1.5V7h3v1.5zM9 9.5h1v-1H9v1zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm10 5.5h1v-3h-1v3z"/>';
    } else if (type.includes('image')) {
      svgPath = '<path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>';
    } else if (type.includes('video')) {
      svgPath = '<path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>';
    } else if (type.includes('audio')) {
      svgPath = '<path d="M12 3v9.28c-.47-.17-.97-.28-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h4V3h-7z"/>';
    } else if (type.includes('word') || type.includes('document')) {
      svgPath = '<path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>';
    } else if (type.includes('excel') || type.includes('spreadsheet')) {
      svgPath = '<path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>';
    } else if (type.includes('powerpoint') || type.includes('presentation')) {
      svgPath = '<path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-8 12H9.5v-2h1c.8 0 1.5-.7 1.5-1.5v-1c0-.8-.7-1.5-1.5-1.5H8v8h1.5v-2.5h1.5c1.1 0 2-.9 2-2v-1c0-1.1-.9-2-2-2zm5 2h-3V9h3c.8 0 1.5.7 1.5 1.5v5c0 .8-.7 1.5-1.5 1.5z"/>';
    } else if (type.includes('zip') || type.includes('archive') || type.includes('compressed')) {
      svgPath = '<path d="M14 17H7v-2h7v2zm0-4H7v-2h7v2zm0-4H7V7h7v2zM19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-.14 0-.27.01-.4.04-.39.08-.74.28-1.01.55-.18.18-.33.4-.43.64-.1.23-.16.49-.16.77v14c0 .27.06.54.16.78s.25.45.43.64c.27.27.62.47 1.01.55.13.02.26.03.4.03h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7-.25c.41 0 .75.34.75.75s-.34.75-.75.75-.75-.34-.75-.75.34-.75.75-.75zM19 15v4H5V5h14v10z"/>';
    } else if (type.includes('text')) {
      svgPath = '<path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>';
    } else {
      svgPath = '<path d="M6 2c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6H6zm7 7V3.5L18.5 9H13z"/>';
    }

    return this.sanitizer.bypassSecurityTrustHtml(svgPath);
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
