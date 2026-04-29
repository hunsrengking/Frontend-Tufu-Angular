import { Component, OnInit } from '@angular/core';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgIf, NgClass } from '@angular/common';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule, NgIf, NgClass],
  templateUrl: './user-form.component.html',
  styleUrl: './users.component.css'
})
export class UserFormComponent implements OnInit {
  isEditMode = false;
  userId: string | null = null;
  userForm!: FormGroup;
  isSubmitted = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.userId = this.route.snapshot.paramMap.get('id');
    
    if (this.userId) {
      this.isEditMode = true;
      // Mock fetching user data for editing
      this.userForm.patchValue({
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@gmail.com',
        role: 'admin',
        status: 'active'
      });
    }
  }

  initForm(): void {
    this.userForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      role: ['user', Validators.required],
      status: ['active', Validators.required]
    });
  }

  get f() { return this.userForm.controls; }

  onSubmit(): void {
    this.isSubmitted = true;
    
    if (this.userForm.invalid) {
      return;
    }
    
    console.log('Form Data:', this.userForm.value);
    // Proceed to save data via service, then navigate
    this.router.navigate(['/users']);
  }
}
