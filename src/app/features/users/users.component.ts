import { Component, OnInit, signal, inject } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UserService } from '../../core/services/user.service';
import { RoleService } from '../../core/services/role.service';
import { User } from '../../core/models/user.model';
import { Role } from '../../core/models/role.model';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [NgFor, RouterLink],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
})
export class UsersComponent implements OnInit {
  private userService = inject(UserService);
  private roleService = inject(RoleService);

  users = signal<User[]>([]); // Signal for holding loaded users list
  roles = signal<Role[]>([]); // Signal for holding loaded roles list

  ngOnInit(): void {
    this.loadRoles();
    this.loadUsers();
  }

  loadRoles(): void {
    this.roleService.getRoles().subscribe({
      next: (data) => {
        this.roles.set(data);
      },
      error: (err) => {
        console.error('Failed to load roles:', err);
      }
    });
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users.set(data);
      },
      error: (err) => {
        console.error('Failed to load users:', err);
      }
    });
  }

  deleteUser(id: number): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => {
          this.loadUsers();
        },
        error: (err) => {
          console.error('Failed to delete user:', err);
        }
      });
    }
  }

  getRoleName(roleId: number | undefined): string {
    if (!roleId) return 'User';
    const found = this.roles().find(r => r.id === roleId);
    return found ? found.name : 'User';
  }
}