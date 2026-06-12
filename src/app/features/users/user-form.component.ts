import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';
import { UserService } from '../../core/services/user.service';
import { RoleService } from '../../core/services/role.service';
import { User, CreateUserRequest } from '../../core/models/user.model';
import { Role } from '../../core/models/role.model';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule, FormsModule, NgIf, NgFor],
  templateUrl: './user-form.component.html',
  styleUrl: './users.component.css'
})
export class UserFormComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private roleService = inject(RoleService);
  private cdr = inject(ChangeDetectorRef);

  isEditMode = false;
  userId: string | null = null;
  userForm!: FormGroup;
  isSubmitted = false;
  existingUser: User | null = null;

  // Dual list box for roles
  availableRoles: string[] = [];
  selectedRoles: string[] = [];
  selectedAvailable: string[] = [];
  selectedSelected: string[] = [];
  private allRoles: Role[] = [];

  ngOnInit(): void {
    this.initForm();
    this.userId = this.route.snapshot.paramMap.get('id');
    this.loadRolesAndUser();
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

  loadRolesAndUser(): void {
    this.roleService.getRoles().subscribe({
      next: (rolesData) => {
        this.allRoles = rolesData;

        if (this.userId) {
          this.isEditMode = true;
          this.userService.getUserById(Number(this.userId)).subscribe({
            next: (user) => {
              this.existingUser = user;

              // Map user roleId to Selected list
              const userRoleId = user.roleId;
              const matchedRole = this.allRoles.find(r => r.id === userRoleId);
              if (matchedRole) {
                this.selectedRoles = [matchedRole.name];
                this.availableRoles = this.allRoles.filter(r => r.id !== userRoleId).map(r => r.name);
              } else {
                this.selectedRoles = [];
                this.availableRoles = this.allRoles.map(r => r.name);
              }

              this.userForm.patchValue({
                username: user.username,
                firstName: user.firstname,
                lastName: user.lastname,
                email: user.email,
                autoGeneratePassword: true, // true by default when editing
                overridePasswordPolicy: false,
                office: 'Head Office', // Default placeholder
                staff: user.staffId ? user.staffId.toString() : ''
              });
              this.togglePasswordFields();
              this.cdr.detectChanges();
            },
            error: (err) => {
              console.error('Failed to load user for edit:', err);
            }
          });
        } else {
          this.availableRoles = this.allRoles.map(r => r.name);
          this.selectedRoles = [];
          this.togglePasswordFields();
        }
      },
      error: (err) => {
        console.error('Failed to load roles:', err);
      }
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
    const matchedRole = this.allRoles.find(r => r.name === selectedRoleName);

    if (this.isEditMode && this.userId) {
      const userPayload: User = {
        firstname: formVal.firstName,
        lastname: formVal.lastName,
        email: formVal.email || `${formVal.username}@tufu.com`,
        roleId: matchedRole ? matchedRole.id : undefined,
        enabled: true,
        username: formVal.username,
        password: formVal.autoGeneratePassword ? '123' : formVal.password,
        isLock: this.existingUser ? this.existingUser.isLock : false,
        staffId: formVal.staff ? Number(formVal.staff) : undefined
      };
      this.userService.updateUser(Number(this.userId), userPayload).subscribe({
        next: () => this.router.navigate(['/users']),
        error: (err) => console.error('Error updating user:', err)
      });
    } else {
      const createPayload: CreateUserRequest = {
        username: formVal.username,
        firstname: formVal.firstName,
        lastname: formVal.lastName,
        password: formVal.autoGeneratePassword ? '' : formVal.password,
        email: formVal.email || `${formVal.username}@tufu.com`,
        roleId: matchedRole ? matchedRole.id! : 0,
        isGeneratePassword: formVal.autoGeneratePassword ?? false,
        staffId: formVal.staff ? Number(formVal.staff) : 0
      };
      this.userService.createUser(createPayload).subscribe({
        next: () => this.router.navigate(['/users']),
        error: (err) => console.error('Error creating user:', err)
      });
    }
  }
}


