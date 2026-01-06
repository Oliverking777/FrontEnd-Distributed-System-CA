import { Pipe, PipeTransform } from '@angular/core';

/**
 * File Size Pipe
 * Converts bytes to human-readable format (KB, MB, GB, TB)
 *
 * Usage: {{ fileSize | fileSize }}
 * Example: 1536000 | fileSize => "1.46 MB"
 */
@Pipe({
  name: 'fileSize',
  standalone: false
})
export class FileSizePipe implements PipeTransform {

  transform(bytes: number, decimals: number = 2): string {
    if (bytes === 0) return '0 Bytes';
    if (!bytes || bytes < 0) return 'N/A';

    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB'];

    const i = Math.floor(Math.log(bytes) / Math.log(k));
    const size = parseFloat((bytes / Math.pow(k, i)).toFixed(dm));

    return `${size} ${sizes[i]}`;
  }
}
