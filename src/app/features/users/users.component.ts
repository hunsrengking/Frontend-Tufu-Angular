import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [NgFor, RouterLink],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
})
export class UsersComponent {
  users = [
    {
      id: '1',
      name: 'Admin User',
      email: 'admin@gmail.com',
      role: 'Admin',
      status: 'Active',
    },
    {
      id: '2',
      name: 'Normal User',
      email: 'user@gmail.com',
      role: 'User',
      status: 'Active',
    },
  ];
}