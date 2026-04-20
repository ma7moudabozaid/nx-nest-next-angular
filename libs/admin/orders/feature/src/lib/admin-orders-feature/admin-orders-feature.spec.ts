import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminOrdersFeature } from './admin-orders-feature';

describe('AdminOrdersFeature', () => {
  let component: AdminOrdersFeature;
  let fixture: ComponentFixture<AdminOrdersFeature>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminOrdersFeature]
    }).compileComponents();

    fixture = TestBed.createComponent(AdminOrdersFeature);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
