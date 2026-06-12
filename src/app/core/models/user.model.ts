export interface User {
  id?: number;
  isDeleted?: boolean;
  username: string;
  firstname: string;
  lastname: string;
  password?: string;
  email: string;
  roleId?: number;
  enabled?: boolean;
  failedlogin?: number;
  isLock?: boolean;
  isGeneratePassword?: boolean;
  staffId?: number;
  StaffId?: number;
}

export interface CreateUserRequest extends User {
  username: string;
  firstname: string;
  lastname: string;
  password: string;
  email: string;
  roleId: number;
  isGeneratePassword: boolean;
  staffId: number;
}
