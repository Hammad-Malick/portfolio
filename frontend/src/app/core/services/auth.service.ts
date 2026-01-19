import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { LoginRequest, LoginResponse, User } from '../models/auth.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'portfolio_token';
  private readonly USER_KEY = 'portfolio_user';
  
  // Signals for reactive state
  isAuthenticated = signal<boolean>(false);
  currentUser = signal<User | null>(null);
  
  // BehaviorSubject for observables (backward compatibility)
  private authState$ = new BehaviorSubject<boolean>(false);
  
  constructor(private http: HttpClient) {
    this.initializeAuth();
  }
  
  private initializeAuth(): void {
    const token = this.getToken();
    const user = this.getStoredUser();
    
    if (token && user) {
      this.isAuthenticated.set(true);
      this.currentUser.set(user);
      this.authState$.next(true);
    }
  }
  
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, credentials)
      .pipe(
        tap(response => {
          this.setToken(response.access_token);
          this.setUser(response.user);
          this.isAuthenticated.set(true);
          this.currentUser.set(response.user);
          this.authState$.next(true);
        })
      );
  }
  
  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.isAuthenticated.set(false);
    this.currentUser.set(null);
    this.authState$.next(false);
  }
  
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }
  
  private setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }
  
  private setUser(user: User): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }
  
  private getStoredUser(): User | null {
    const userStr = localStorage.getItem(this.USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  }
  
  isAdmin(): boolean {
    const user = this.currentUser();
    return user?.role === 'admin';
  }
  
  getAuthState(): Observable<boolean> {
    return this.authState$.asObservable();
  }
}
