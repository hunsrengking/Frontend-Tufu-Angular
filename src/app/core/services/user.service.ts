import { Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';
import { User, CreateUserRequest } from '../models/user.model';

@Injectable({
    providedIn: 'root'
})
export class UserService {
    constructor(private apiService: ApiService) { }

    getUsers() {
        return this.apiService.get<User[]>('users');
    }

    getUserById(id: number) {
        return this.apiService.get<User>(`users/${id}`);
    }

    createUser(user: CreateUserRequest) {
        return this.apiService.post<User>('users', user);
    }

    updateUser(id: number, user: User) {
        return this.apiService.put<User>(`users/${id}`, user);
    }

    deleteUser(id: number) {
        return this.apiService.delete<any>(`users/${id}`);
    }
}