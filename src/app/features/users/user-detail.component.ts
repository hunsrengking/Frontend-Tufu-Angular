import { Component, OnInit } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './user-detail.component.html',
  styleUrl: './users.component.css'
})
export class UserDetailComponent implements OnInit {
  userId: string | null = null;
  
  user = {
    id: '1',
    name: 'Admin User',
    email: 'admin@gmail.com',
    role: 'Administrator',
    status: 'Active',
    joinDate: 'Oct 24, 2023',
    lastLogin: '2 mins ago',
    location: 'New York, USA',
    phone: '+1 (555) 123-4567',
    storageUsed: '2.5 GB',
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.userId = this.route.snapshot.paramMap.get('id');
    // In a real app, fetch user details based on this.userId
  }
}
