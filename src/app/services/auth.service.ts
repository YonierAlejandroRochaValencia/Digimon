import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  public currentUser = signal<string | null>(localStorage.getItem('currentUser'));

  constructor() {}

  login(username: string) {
    localStorage.setItem('currentUser', username);
    this.currentUser.set(username);
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.currentUser.set(null);
  }
}
