import { Component, OnInit, ViewChild, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { SharedModule } from '../../../../shared/shared.module';
import { FileService } from '../../../../core/services/file.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { FileListItemResponse, FileSearchRequest } from '../../../../core/models/file.model';
import { PageResponse } from '../../../../core/models/common.mode';
import { ConfirmDialogComponent } from './../../../../shared/confirm-dialog/confirm-dialog.component';
import { SvgIconComponent } from '../../../../shared/svg-icon/svg-icon.component';
import { debounceTime, distinctUntilChanged, finalize } from 'rxjs/operators';

/**
 * My Files Component
 * Responsive file management with SVG icons
 */
@Component({
  selector: 'app-my-files',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule,
    MatPaginatorModule,
    SvgIconComponent
  ],
  templateUrl: './my-files.component.html',
  styleUrls: ['./my-files.component.css']
})
export class MyFilesComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  files: FileListItemResponse[] = [];
  isLoading = false;
  searchControl = new FormControl('');

  // Track files being deleted to show loading state
  deletingFiles = new Set<string>();

  // Track files being downloaded
  downloadingFiles = new Set<string>();

  // Pagination - Responsive defaults
  totalElements = 0;
  pageSize = 12;
  pageIndex = 0;

  // Sorting
  sortBy = 'uploadedAt';
  sortDirection = 'DESC';

  // Filter
  selectedStatus = 'ALL';
  selectedType = 'ALL';

  statusOptions = ['ALL', 'ACTIVE', 'UPLOADING', 'DELETED', 'CORRUPTED'];
  typeOptions = ['ALL', 'IMAGE', 'VIDEO', 'DOCUMENT', 'ARCHIVE', 'OTHER'];

  // Responsive properties
  isMobile = false;
  isTablet = false;
  screenWidth = 0;

  constructor(
    private fileService: FileService,
    private notificationService: NotificationService,
    private dialog: MatDialog
  ) {
    this.checkScreenSize();
  }

  ngOnInit(): void {
    this.loadFiles();
    this.setupSearch();
    this.adjustPaginationForScreen();
  }

  /**
   * Listen to window resize events
   */
  @HostListener('window:resize', ['$event'])
  onResize(event?: any): void {
    this.checkScreenSize();
    this.adjustPaginationForScreen();
  }

  /**
   * Check screen size and set responsive flags
   */
  private checkScreenSize(): void {
    this.screenWidth = window.innerWidth;
    this.isMobile = this.screenWidth < 768;
    this.isTablet = this.screenWidth >= 768 && this.screenWidth < 1024;
  }

  /**
   * Adjust pagination settings based on screen size
   */
  private adjustPaginationForScreen(): void {
    if (this.isMobile) {
      // On mobile, show fewer items per page
      if (this.pageSize > 6) {
        this.pageSize = 6;
      }
    } else if (this.isTablet) {
      // On tablet, moderate number
      if (this.pageSize < 6) {
        this.pageSize = 12;
      }
    }
  }

  /**
   * Setup search with debounce
   */
  setupSearch(): void {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe(() => {
        this.pageIndex = 0;
        if (this.paginator) {
          this.paginator.firstPage();
        }
        this.loadFiles();
      });
  }

  /**
   * Load files based on search term
   */
  loadFiles(): void {
    this.isLoading = true;
    const searchTerm = this.searchControl.value?.trim() || '';

    if (searchTerm) {
      this.searchFiles(searchTerm);
    } else {
      this.listFiles();
    }
  }

  /**
   * List all files with pagination
   */
  listFiles(): void {
    this.fileService.listFiles(
      this.pageIndex,
      this.pageSize,
      this.sortBy,
      this.sortDirection
    )
      .pipe(finalize(() => this.isLoading = false))
      .subscribe({
        next: (response: PageResponse<FileListItemResponse>) => {
          this.files = response.content;
          this.totalElements = response.totalElements;
        },
        error: (error) => {
          console.error('Failed to load files:', error);
          this.handleError('load files', error);
        }
      });
  }

  /**
   * Search files with filters
   */
  searchFiles(searchTerm: string): void {
    const searchRequest: FileSearchRequest = {
      searchTerm,
      status: this.selectedStatus !== 'ALL' ? this.selectedStatus : undefined,
      page: this.pageIndex,
      size: this.pageSize,
      sortBy: this.sortBy,
      sortDirection: this.sortDirection
    };

    this.fileService.searchFiles(searchRequest)
      .pipe(finalize(() => this.isLoading = false))
      .subscribe({
        next: (response: PageResponse<FileListItemResponse>) => {
          this.files = response.content;
          this.totalElements = response.totalElements;
        },
        error: (error) => {
          console.error('Failed to search files:', error);
          this.handleError('search files', error);
        }
      });
  }

  /**
   * Handle page change event
   */
  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadFiles();

    // Scroll to top on page change for better UX
    if (this.isMobile || this.isTablet) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /**
   * Download file
   */
  onDownloadFile(file: FileListItemResponse): void {
    // Prevent multiple downloads
    if (this.downloadingFiles.has(file.id)) {
      return;
    }

    this.downloadingFiles.add(file.id);

    // Show different messages based on screen size
    const message = this.isMobile
      ? `Downloading...`
      : `Downloading ${file.fileName}...`;
    this.notificationService.info(message);

    this.fileService.downloadFile(file.id)
      .pipe(
        finalize(() => {
          this.downloadingFiles.delete(file.id);
        })
      )
      .subscribe({
        next: (blob: Blob) => {
          // Create download link
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = file.fileName;

          // Trigger download
          document.body.appendChild(link);
          link.click();

          // Clean up
          document.body.removeChild(link);
          window.URL.revokeObjectURL(url);

          const successMsg = this.isMobile
            ? 'Download complete'
            : `${file.fileName} downloaded successfully`;
          this.notificationService.success(successMsg);
        },
        error: (error) => {
          console.error('Failed to download file:', error);
          this.handleError(`download ${file.fileName}`, error);
        }
      });
  }

  /**
   * Delete file with confirmation
   */
  onDeleteFile(file: FileListItemResponse): void {
    // Adjust dialog width for mobile
    const dialogWidth = this.isMobile ? '90vw' : '450px';

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete File',
        message: `Are you sure you want to delete "${file.fileName}"?\n\nThis action will permanently delete:\n• The file and all its chunks\n• All transfer logs\n• All associated metadata\n\nThis cannot be undone.`,
        confirmText: 'Delete',
        cancelText: 'Cancel',
        confirmColor: 'warn'
      },
      width: dialogWidth,
      maxWidth: '95vw',
      disableClose: false
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.deleteFile(file);
      }
    });
  }

  /**
   * Delete file
   */
  private deleteFile(file: FileListItemResponse): void {
    // Prevent multiple delete attempts
    if (this.deletingFiles.has(file.id)) {
      return;
    }

    this.deletingFiles.add(file.id);

    this.fileService.deleteFile(file.id)
      .pipe(
        finalize(() => {
          this.deletingFiles.delete(file.id);
        })
      )
      .subscribe({
        next: (response) => {
          const successMsg = this.isMobile
            ? 'File deleted'
            : `${file.fileName} deleted successfully`;
          this.notificationService.success(successMsg);

          // Remove file from current view immediately
          this.files = this.files.filter(f => f.id !== file.id);
          this.totalElements = Math.max(0, this.totalElements - 1);

          // If current page is empty and not the first page, go to previous page
          if (this.files.length === 0 && this.pageIndex > 0) {
            this.pageIndex--;
            if (this.paginator) {
              this.paginator.previousPage();
            } else {
              this.loadFiles();
            }
          } else if (this.files.length === 0) {
            // If on first page and empty, reload
            this.loadFiles();
          }
        },
        error: (error) => {
          console.error('Failed to delete file:', error);
          this.handleDeleteError(file.fileName, error);
        }
      });
  }

  /**
   * View file details
   */
  onViewFile(file: FileListItemResponse): void {
    console.log('View file:', file);
    this.notificationService.info('File details view coming soon');
  }

  /**
   * Rename file
   */
  onRenameFile(file: FileListItemResponse): void {
    console.log('Rename file:', file);
    this.notificationService.info('Rename functionality coming soon');
  }

  /**
   * Clear search input
   */
  clearSearch(): void {
    this.searchControl.setValue('');
  }

  /**
   * Check if file is being deleted
   */
  isDeleting(fileId: string): boolean {
    return this.deletingFiles.has(fileId);
  }

  /**
   * Check if file is being downloaded
   */
  isDownloading(fileId: string): boolean {
    return this.downloadingFiles.has(fileId);
  }

  /**
   * Refresh files list
   */
  refreshFiles(): void {
    this.pageIndex = 0;
    if (this.paginator) {
      this.paginator.firstPage();
    }
    this.loadFiles();
  }

  /**
   * Handle general errors
   */
  private handleError(action: string, error: any): void {
    let errorMessage = `Failed to ${action}`;

    if (error.error) {
      if (typeof error.error === 'string') {
        errorMessage = error.error;
      } else if (error.error.message) {
        errorMessage = error.error.message;
      }
    } else if (error.message) {
      errorMessage = error.message;
    }

    // Handle specific HTTP status codes
    switch (error.status) {
      case 401:
        errorMessage = 'You are not authorized. Please log in again.';
        break;
      case 403:
        errorMessage = `You do not have permission to ${action}`;
        break;
      case 404:
        errorMessage = 'Resource not found';
        break;
      case 500:
        errorMessage = 'Server error occurred. Please try again later.';
        break;
      case 0:
        errorMessage = 'Cannot connect to server. Please check your internet connection.';
        break;
    }

    // Shorten error messages on mobile
    if (this.isMobile && errorMessage.length > 60) {
      errorMessage = errorMessage.substring(0, 57) + '...';
    }

    this.notificationService.error(errorMessage);
  }

  /**
   * Handle delete-specific errors
   */
  private handleDeleteError(fileName: string, error: any): void {
    let errorMessage = `Failed to delete ${fileName}`;

    if (error.error) {
      if (typeof error.error === 'string') {
        errorMessage = error.error;
      } else if (error.error.message) {
        errorMessage = error.error.message;
      }
    } else if (error.message) {
      errorMessage = error.message;
    }

    // Handle specific error cases for deletion
    switch (error.status) {
      case 403:
        errorMessage = this.isMobile
          ? 'Permission denied'
          : `You do not have permission to delete ${fileName}`;
        break;
      case 404:
        errorMessage = this.isMobile
          ? 'File not found'
          : `${fileName} not found. It may have already been deleted`;
        // Reload to refresh the list
        this.loadFiles();
        break;
      case 409:
        errorMessage = this.isMobile
          ? 'Cannot delete file'
          : `Cannot delete ${fileName}. It may be in use or locked`;
        break;
      case 500:
        errorMessage = 'Server error. Please try again later';
        break;
      case 0:
        errorMessage = 'Cannot connect to server';
        break;
    }

    this.notificationService.error(errorMessage);
  }

  /**
   * Get file icon name for SVG component
   */
  getFileIconName(contentType: string): string {
    if (contentType.startsWith('image/')) return 'image';
    if (contentType.startsWith('video/')) return 'video';
    if (contentType.includes('pdf') || contentType.includes('document')) return 'document';
    if (contentType.includes('zip') || contentType.includes('archive')) return 'archive';
    return 'file';
  }

  /**
   * Get file icon (legacy support)
   */
  getFileIcon(contentType: string): string {
    return this.fileService.getFileIcon(contentType);
  }

  /**
   * Get file color
   */
  getFileColor(contentType: string): string {
    return this.fileService.getFileColor(contentType);
  }

  /**
   * Get responsive page size options
   */
  getPageSizeOptions(): number[] {
    if (this.isMobile) {
      return [6, 12, 24];
    } else if (this.isTablet) {
      return [6, 12, 24, 48];
    }
    return [6, 12, 24, 48];
  }
}
