import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { DividerModule } from 'primeng/divider';
import { CardModule } from 'primeng/card';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { AuthService } from '../../core/guards/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    DividerModule,
    CardModule,
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  loading = false;

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private messageService: MessageService,
    private authService: AuthService
  ) { }

  login() {
    if (this.form.invalid) return;

    this.loading = true;

    const { email, password } = this.form.value;

    this.authService.login(email!, password!)
      .subscribe({
        next: (res) => {
          localStorage.setItem('token', res.token);
          localStorage.setItem('user', JSON.stringify(res.user));

          this.messageService.add({
            severity: 'success',
            summary: 'Login Successful',
            detail: `Welcome ${res.user.name}`
          });

          this.router.navigate(['/milk-collection']);
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Login Failed',
            detail: 'Invalid credentials'
          });
        }
      })
      .add(() => this.loading = false);
  }

  loginWithGoogle() {
    // 🔵 UI-only Google login (mock)
    setTimeout(() => {
      localStorage.setItem('token', 'google-mock-token');

      this.messageService.add({
        severity: 'success',
        summary: 'Google Login',
        detail: 'Logged in with Google'
      });

      this.router.navigate(['/milk-collection']);
    }, 800);
  }
}
