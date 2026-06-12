import { Component, OnInit, signal, inject } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { UserService } from '../../core/services/user.service';
import { RoleService } from '../../core/services/role.service';
import { User } from '../../core/models/user.model';
import { Role } from '../../core/models/role.model';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [RouterLink, NgIf],
  templateUrl: './user-detail.component.html',
  styleUrl: './users.component.css'
})
export class UserDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private userService = inject(UserService);
  private roleService = inject(RoleService);

  userId: string | null = null;
  user = signal<User | null>(null);
  roles = signal<Role[]>([]);

  ngOnInit(): void {
    this.loadRoles();
    this.userId = this.route.snapshot.paramMap.get('id');
    if (this.userId) {
      this.userService.getUserById(Number(this.userId)).subscribe({
        next: (data) => {
          this.user.set(data);
        },
        error: (err) => {
          console.error('Failed to load user details:', err);
        }
      });
    }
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

  getRoleName(roleId: number | undefined): string {
    if (!roleId) return 'User';
    const found = this.roles().find(r => r.id === roleId);
    return found ? found.name : 'User';
  }
}

