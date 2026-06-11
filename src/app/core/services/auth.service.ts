import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../api/api.service';
import { LoginRequest } from '../models/login.model';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    constructor(
        private apiService: ApiService,
        private router: Router
    ) { }

    login(data: LoginRequest) {
        return this.apiService.post<any>('auth/login', data);
    }

    saveToken(token: string) {
        if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
            localStorage.setItem('token', token);
        }
    }

    isLoggedIn(): boolean {
        if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
            return !!localStorage.getItem('token');
        }
        return false;
    }

    logout() {
        if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
            localStorage.removeItem('token');
        }
        this.router.navigate(['/login']);
    }
}