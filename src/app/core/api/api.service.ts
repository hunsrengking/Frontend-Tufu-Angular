import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class ApiService {
    private apiUrl = 'http://192.168.100.149:8080/api';

    constructor(private http: HttpClient) { }

    get<T>(endpoint: string) {
        return this.http.get<T>(`${this.apiUrl}/${endpoint}`, {
            headers: this.getHeaders()
        });
    }

    post<T>(endpoint: string, data: any) {
        return this.http.post<T>(`${this.apiUrl}/${endpoint}`, data, {
            headers: this.getHeaders()
        });
    }

    put<T>(endpoint: string, data: any) {
        return this.http.put<T>(`${this.apiUrl}/${endpoint}`, data, {
            headers: this.getHeaders()
        });
    }

    delete<T>(endpoint: string) {
        return this.http.delete<T>(`${this.apiUrl}/${endpoint}`, {
            headers: this.getHeaders()
        });
    }

    private getHeaders() {
        let token: string | null = null;
        if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
            token = localStorage.getItem('token');
        }

        return new HttpHeaders({
            Authorization: token ? `Bearer ${token}` : ''
        });
    }
}
