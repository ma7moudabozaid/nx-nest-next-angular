import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminUsersFeature } from './admin-users-feature';

describe('AdminUsersFeature', () => {
  let component: AdminUsersFeature;
  let fixture: ComponentFixture<AdminUsersFeature>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminUsersFeature]
    }).compileComponents();

    fixture = TestBed.createComponent(AdminUsersFeature);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
