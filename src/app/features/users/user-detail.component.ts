import { Component, OnInit } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { UserService } from '../../core/services/user.service';
import { User } from '../../core/models/user.model';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [RouterLink, NgIf],
  templateUrl: './user-detail.component.html',
  styleUrl: './users.component.css'
})
export class UserDetailComponent implements OnInit {
  userId: string | null = null;
  user: User | null = null;

  constructor(
    private route: ActivatedRoute,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.userId = this.route.snapshot.paramMap.get('id');
    if (this.userId) {
      this.userService.getUserById(Number(this.userId)).subscribe({
        next: (data) => {
          this.user = data;
        },
        error: (err) => {
          console.error('Failed to load user details:', err);
        }
      });
    }
  }

  getRoleName(roleId: number | undefined): string {
    if (roleId === 1) return 'Admin';
    if (roleId === 2) return 'Editor';
    return 'User';
  }
}

