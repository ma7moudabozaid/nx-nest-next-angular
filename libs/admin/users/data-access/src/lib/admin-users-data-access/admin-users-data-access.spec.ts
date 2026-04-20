import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminUsersDataAccess } from './admin-users-data-access';

describe('AdminUsersDataAccess', () => {
  let component: AdminUsersDataAccess;
  let fixture: ComponentFixture<AdminUsersDataAccess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminUsersDataAccess]
    }).compileComponents();

    fixture = TestBed.createComponent(AdminUsersDataAccess);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
