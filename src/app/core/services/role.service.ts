import { Injectable } from "@angular/core";
import { ApiService } from "../api/api.service";
import { Role } from "../models/role.model";

@Injectable({
    providedIn: 'root'
})
export class RoleService {
    constructor(
        private apiService: ApiService
    ) { }

    getRoles() {
        return this.apiService.get<Role[]>('roles');
    }

    getRoleById(id: number) {
        return this.apiService.get<Role>(`roles/${id}`);
    }

    createRole(user: Role) {
        return this.apiService.post<Role>('roles', user);
    }

    updateRole(id: number, user: Role) {
        return this.apiService.put<Role>(`roles/${id}`, user);
    }

    deleteRole(id: number) {
        return this.apiService.delete<any>(`roles/${id}`);
    }
}