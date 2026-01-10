import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FileListItemResponse } from '../../core/models/file.model';
import { FileService } from '../../core/services/file.service';
import { TruncatePipe } from '../../shared/pipes/truncate.pipe';
import { TimeAgoPipe } from '../pipes/time-ago.pipe';

/**
 * File Card Component
 * Displays file information in a card format
 */
@Component({
  selector: 'app-file-card',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatChipsModule,
    MatTooltipModule,
    TruncatePipe,
    TimeAgoPipe
  ],
  templateUrl: './file-card.component.html',
  styleUrl: './file-card.component.css'
})
export class FileCardComponent {
  @Input() file!: FileListItemResponse;
  @Input() showActions: boolean = true;
  @Input() showOwner: boolean = false;

  @Output() download = new EventEmitter<FileListItemResponse>();
  @Output() delete = new EventEmitter<FileListItemResponse>();
  @Output() view = new EventEmitter<FileListItemResponse>();
  @Output() rename = new EventEmitter<FileListItemResponse>();

  // SVG icon paths
  icons = {
    // File type icons
    document: 'M6 2c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6H6zm7 7V3.5L18.5 9H13z',
    image: 'M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z',
    video: 'M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z',
    audio: 'M12 3v9.28c-.47-.17-.97-.28-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h4V3h-7z',
    pdf: 'M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8.5 7.5c0 .83-.67 1.5-1.5 1.5H9v2H7.5V7H10c.83 0 1.5.67 1.5 1.5v1zm5 2c0 .83-.67 1.5-1.5 1.5h-2.5V7H15c.83 0 1.5.67 1.5 1.5v3zm4-3H19v1h1.5V11H19v2h-1.5V7h3v1.5zM9 9.5h1v-1H9v1zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm10 5.5h1v-3h-1v3z',
    archive: 'M20.54 5.23l-1.39-1.68C18.88 3.21 18.47 3 18 3H6c-.47 0-.88.21-1.16.55L3.46 5.23C3.17 5.57 3 6.02 3 6.5V19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6.5c0-.48-.17-.93-.46-1.27zM12 17.5L6.5 12H10v-2h4v2h3.5L12 17.5zM5.12 5l.81-1h12l.94 1H5.12z',
    file: 'M6 2c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6H6zm7 7V3.5L18.5 9H13z',
    // Info icons
    storage: 'M2 20h20v-4H2v4zm2-3h2v2H4v-2zM2 4v4h20V4H2zm4 3H4V5h2v2zm-4 7h20v-4H2v4zm2-3h2v2H4v-2z',
    schedule: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',
    person: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
    copy: 'M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z',
    // Action icons
    download: 'M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z',
    edit: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
    deleteIcon: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z'
  };

  constructor(private fileService: FileService) {}

  /**
   * Get file icon based on content type
   */
  getFileIcon(): string {
    const iconName = this.fileService.getFileIcon(this.file.contentType);
    // Map Material icon names to our SVG icons
    const iconMap: { [key: string]: string } = {
      'insert_drive_file': 'file',
      'description': 'document',
      'image': 'image',
      'movie': 'video',
      'audiotrack': 'audio',
      'picture_as_pdf': 'pdf',
      'folder_zip': 'archive'
    };
    return iconMap[iconName] || 'file';
  }

  /**
   * Get file color based on content type
   */
  getFileColor(): string {
    return this.fileService.getFileColor(this.file.contentType);
  }

  /**
   * Get status color
   */
  getStatusColor(): string {
    switch (this.file.status) {
      case 'ACTIVE':
        return '#4caf50';
      case 'UPLOADING':
        return '#2196f3';
      case 'DELETED':
        return '#f44336';
      case 'CORRUPTED':
        return '#ff5722';
      default:
        return '#9e9e9e';
    }
  }

  /**
   * Handle download
   */
  onDownload(event: Event): void {
    event.stopPropagation();
    this.download.emit(this.file);
  }

  /**
   * Handle delete
   */
  onDelete(event: Event): void {
    event.stopPropagation();
    this.delete.emit(this.file);
  }

  /**
   * Handle view details
   */
  onView(): void {
    this.view.emit(this.file);
  }

  /**
   * Handle rename
   */
  onRename(event: Event): void {
    event.stopPropagation();
    this.rename.emit(this.file);
  }

  getIconPath(iconName: string): string {
    return this.icons[iconName as keyof typeof this.icons] || this.icons.file;
  }
}
