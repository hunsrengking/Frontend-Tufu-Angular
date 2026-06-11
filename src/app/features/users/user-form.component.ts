import { Component, OnInit } from '@angular/core';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';
import { UserService } from '../../core/services/user.service';
import { User } from '../../core/models/user.model';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule, FormsModule, NgIf, NgFor],
  templateUrl: './user-form.component.html',
  styleUrl: './users.component.css'
})
export class UserFormComponent implements OnInit {
  isEditMode = false;
  userId: string | null = null;
  userForm!: FormGroup;
  isSubmitted = false;
  existingUser: User | null = null;

  // Dual list box for roles
  availableRoles = ['Super user', 'Read only', 'Cleark', 'Tellers'];
  selectedRoles: string[] = [];
  selectedAvailable: string[] = [];
  selectedSelected: string[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.userId = this.route.snapshot.paramMap.get('id');
    
    if (this.userId) {
      this.isEditMode = true;
      this.userService.getUserById(Number(this.userId)).subscribe({
        next: (user) => {
          this.existingUser = user;
          
          // Map user roleId to Selected list
          const mappedRole = this.getRoleName(user.roleId);
          this.selectedRoles = [mappedRole];
          this.availableRoles = this.availableRoles.filter(r => r !== mappedRole);

          this.userForm.patchValue({
            username: user.username,
            firstName: user.firstname,
            lastName: user.lastname,
            email: user.email,
            autoGeneratePassword: true, // true by default when editing
            overridePasswordPolicy: false,
            office: 'Head Office', // Default placeholder
            staff: user.StaffId ? user.StaffId.toString() : ''
          });
          this.togglePasswordFields();
        },
        error: (err) => {
          console.error('Failed to load user for edit:', err);
        }
      });
    } else {
      this.togglePasswordFields();
    }
  }

  initForm(): void {
    this.userForm = this.fb.group({
      username: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.email]],
      autoGeneratePassword: [false],
      overridePasswordPolicy: [false],
      password: [''],
      repeatPassword: [''],
      office: ['', Validators.required],
      staff: ['']
    });
  }

  get f() { return this.userForm.controls; }

  togglePasswordFields(): void {
    const isAuto = this.userForm.get('autoGeneratePassword')?.value;
    const passwordCtrl = this.userForm.get('password');
    const repeatPasswordCtrl = this.userForm.get('repeatPassword');

    if (isAuto) {
      passwordCtrl?.clearValidators();
      repeatPasswordCtrl?.clearValidators();
    } else {
      passwordCtrl?.setValidators([Validators.required, Validators.minLength(3)]);
      repeatPasswordCtrl?.setValidators([Validators.required]);
    }
    passwordCtrl?.updateValueAndValidity();
    repeatPasswordCtrl?.updateValueAndValidity();
  }

  // Transfer list operations
  moveRight(): void {
    this.selectedAvailable.forEach(item => {
      if (!this.selectedRoles.includes(item)) {
        this.selectedRoles.push(item);
      }
      this.availableRoles = this.availableRoles.filter(r => r !== item);
    });
    this.selectedAvailable = [];
  }

  moveLeft(): void {
    this.selectedSelected.forEach(item => {
      if (!this.availableRoles.includes(item)) {
        this.availableRoles.push(item);
      }
      this.selectedRoles = this.selectedRoles.filter(r => r !== item);
    });
    this.selectedSelected = [];
  }

  getRoleName(roleId: number | undefined): string {
    if (roleId === 1) return 'Super user';
    if (roleId === 2) return 'Read only';
    return 'Tellers';
  }

  getRoleIdFromName(roleName: string): number {
    if (roleName === 'Super user') return 1;
    if (roleName === 'Read only') return 2;
    return 3;
  }

  onSubmit(): void {
    this.isSubmitted = true;
    
    // Validate roles selection
    if (this.selectedRoles.length === 0) {
      return;
    }

    if (this.userForm.invalid) {
      return;
    }

    const formVal = this.userForm.value;

    // Validate repeat password
    if (!formVal.autoGeneratePassword && formVal.password !== formVal.repeatPassword) {
      this.userForm.get('repeatPassword')?.setErrors({ passwordMismatch: true });
      return;
    }

    const selectedRoleName = this.selectedRoles[0];
    const userPayload: User = {
      firstname: formVal.firstName,
      lastname: formVal.lastName,
      email: formVal.email || `${formVal.username}@tufu.com`, // fallback email if left blank
      roleId: this.getRoleIdFromName(selectedRoleName),
      enabled: true,
      username: formVal.username,
      password: formVal.autoGeneratePassword ? '123' : formVal.password,
      isLock: this.existingUser ? this.existingUser.isLock : false,
      StaffId: formVal.staff ? Number(formVal.staff) : undefined
    };
    
    const request$ = this.isEditMode && this.userId
      ? this.userService.updateUser(Number(this.userId), userPayload)
      : this.userService.createUser(userPayload);

    request$.subscribe({
      next: () => {
        this.router.navigate(['/users']);
      },
      error: (err) => {
        console.error('Error saving user:', err);
      }
    });
  }
}


