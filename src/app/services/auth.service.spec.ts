import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  it('should authenticate admin and user roles', () => {
    expect(service.login('admin', 'admin123')).toBe(true);
    expect(service.isAdmin()).toBe(true);
    expect(service.isAuthenticated()).toBe(true);
  });

  it('should reject invalid credentials', () => {
    expect(service.login('admin', 'wrong')).toBe(false);
    expect(service.isAuthenticated()).toBe(false);
  });

  it('should logout', () => {
    service.login('user', 'user123');
    service.logout();
    expect(service.isAuthenticated()).toBe(false);
  });
});
