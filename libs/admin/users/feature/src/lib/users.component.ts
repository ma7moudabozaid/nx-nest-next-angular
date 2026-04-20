import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersService } from '@saas/admin-users-data-access';

@Component({
  selector: 'admin-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
})
export class UsersComponent implements OnInit {
  private usersService = inject(UsersService);
  users$ = this.usersService.users$;

  ngOnInit() {
    this.usersService.loadUsers().subscribe();
  }

  updateRole(id: string, role: string) {
    this.usersService.updateRole(id, role).subscribe(() => this.usersService.loadUsers().subscribe());
  }

  deactivate(id: string) {
    this.usersService.deactivate(id).subscribe(() => this.usersService.loadUsers().subscribe());
  }
}
