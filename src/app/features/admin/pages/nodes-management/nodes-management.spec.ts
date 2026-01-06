import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NodesManagement } from './nodes-management';

describe('NodesManagement', () => {
  let component: NodesManagement;
  let fixture: ComponentFixture<NodesManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NodesManagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NodesManagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
