import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminOrdersDataAccess } from './admin-orders-data-access';

describe('AdminOrdersDataAccess', () => {
  let component: AdminOrdersDataAccess;
  let fixture: ComponentFixture<AdminOrdersDataAccess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminOrdersDataAccess]
    }).compileComponents();

    fixture = TestBed.createComponent(AdminOrdersDataAccess);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
