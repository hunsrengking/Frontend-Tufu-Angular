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
        return this.apiService.post<any>('login', data);
    }

    saveToken(token: string) {
        localStorage.setItem('token', token);
    }

    isLoggedIn(): boolean {
        return !!localStorage.getItem('token');
    }

    logout() {
        localStorage.removeItem('token');
        this.router.navigate(['/login']);
    }
}