import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly username = signal('');
  protected readonly password = signal('');
  protected readonly error = signal('');

  protected submit(): void {
    this.error.set('');
    this.auth.login(this.username().trim(), this.password()).subscribe({
      next: () => this.router.navigate(['/tickets']),
      error: () => this.error.set('Invalid username or password.'),
    });
  }
}