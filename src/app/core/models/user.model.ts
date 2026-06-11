export interface User {
  id?: number;
  username: string;
  firstname: string;
  lastname: string;
  email: string;
  password?: string;
  roleId?: number;
  enabled?: boolean;
  isLock?: boolean;
  StaffId?: number;
}