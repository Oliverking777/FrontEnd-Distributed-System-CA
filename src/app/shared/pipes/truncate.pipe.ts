// src/app/shared/pipes/truncate.pipe.ts

import { Pipe, PipeTransform } from '@angular/core';

/**
 * Truncate Pipe
 * Truncates long text and adds ellipsis
 *
 * Usage: {{ text | truncate:50 }}
 * Example: "Very long text..." | truncate:10 => "Very lon..."
 */
@Pipe({
  name: 'truncate',
  standalone: false
})
export class TruncatePipe implements PipeTransform {

  transform(value: string, limit: number = 50, ellipsis: string = '...'): string {
    if (!value) return '';

    if (value.length <= limit) {
      return value;
    }

    return value.substring(0, limit).trim() + ellipsis;
  }
}
