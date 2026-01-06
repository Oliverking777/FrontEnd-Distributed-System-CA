// src/app/shared/pipes/time-ago.pipe.ts

import { Pipe, PipeTransform } from '@angular/core';

/**
 * Time Ago Pipe
 * Converts date to relative time format (e.g., "2 hours ago", "3 days ago")
 *
 * Usage: {{ date | timeAgo }}
 * Example: new Date() | timeAgo => "just now"
 */
@Pipe({
  name: 'timeAgo',
  standalone: false
})
export class TimeAgoPipe implements PipeTransform {

  transform(value: Date | string | number): string {
    if (!value) return 'N/A';

    const date = value instanceof Date ? value : new Date(value);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (seconds < 30) {
      return 'just now';
    }

    const intervals: { [key: string]: number } = {
      year: 31536000,
      month: 2592000,
      week: 604800,
      day: 86400,
      hour: 3600,
      minute: 60,
      second: 1
    };

    for (const [name, secondsInInterval] of Object.entries(intervals)) {
      const interval = Math.floor(seconds / secondsInInterval);

      if (interval >= 1) {
        return interval === 1
          ? `1 ${name} ago`
          : `${interval} ${name}s ago`;
      }
    }

    return 'just now';
  }
}
