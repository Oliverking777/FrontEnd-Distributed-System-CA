import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StorageUsageChartComponent } from './storage-usage-chart.component';

describe('StorageUsageChart', () => {
  let component: StorageUsageChartComponent;
  let fixture: ComponentFixture<StorageUsageChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StorageUsageChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StorageUsageChartComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
