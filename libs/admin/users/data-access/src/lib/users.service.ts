import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '@saas/api-interfaces';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private http = inject(HttpClient);
  
  private usersSubject = new BehaviorSubject<User[]>([]);
  public users$ = this.usersSubject.asObservable();

  loadUsers(): Observable<{items: User[], total: number}> {
    return this.http.get<{items: User[], total: number}>('/api/users').pipe(
      tap((res) => {
        this.usersSubject.next(res.items);
      })
    );
  }

  updateRole(id: string, role: string) {
    return this.http.patch(`/api/users/${id}/role`, { role });
  }

  deactivate(id: string) {
    return this.http.patch(`/api/users/${id}/deactivate`, {});
  }
}
