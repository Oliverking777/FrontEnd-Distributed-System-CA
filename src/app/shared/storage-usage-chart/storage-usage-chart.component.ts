import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StorageQuotaInfo } from '../../core/models/user.model';

/**
 * Storage Usage Chart Component
 * Displays storage usage as a circular progress chart
 */
@Component({
  selector: 'app-storage-usage-chart',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './storage-usage-chart.component.html',
  styleUrl: './storage-usage-chart.component.css'
})
export class StorageUsageChartComponent implements OnChanges {
  @Input() quotaInfo?: StorageQuotaInfo;
  @Input() size: 'small' | 'medium' | 'large' = 'medium';

  usedPercent: number = 0;
  availablePercent: number = 100;
  strokeColor: string = '#4caf50';
  circumference: number = 2 * Math.PI * 45; // radius = 45

  // SVG icon path
  warningIcon = 'M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['quotaInfo'] && this.quotaInfo) {
      this.calculateUsage();
    }
  }

  private calculateUsage(): void {
    if (!this.quotaInfo) return;

    this.usedPercent = this.quotaInfo.utilizationPercent;
    this.availablePercent = 100 - this.usedPercent;

    // Set color based on usage
    if (this.usedPercent >= 90) {
      this.strokeColor = '#f44336'; // Red - Critical
    } else if (this.usedPercent >= 75) {
      this.strokeColor = '#ff9800'; // Orange - Warning
    } else if (this.usedPercent >= 50) {
      this.strokeColor = '#ffc107'; // Amber - Moderate
    } else {
      this.strokeColor = '#4caf50'; // Green - Good
    }
  }

  getStrokeDasharray(): string {
    const offset = (this.usedPercent / 100) * this.circumference;
    return `${offset} ${this.circumference}`;
  }

  getSizeClass(): string {
    return `chart-${this.size}`;
  }
}
