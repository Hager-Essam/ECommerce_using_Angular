import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-log-in',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './log-in.html',
  styleUrl: './log-in.css',
})
export class LogInComponent {
  loginData = { email: '', password: '' };
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private userService: UserService,
    private router: Router,
  ) {}

  onLogin() {
    this.errorMessage = '';
    this.isLoading = true;

    this.userService.login(this.loginData.email, this.loginData.password).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.success) {
          // Token and user are already stored by the service
          const user = this.userService.currentUser();
          
          // Redirect based on user role
          if (user?.role === 'admin') {
            this.router.navigate(['/admin']);
          } else if (user?.role === 'seller') {
            this.router.navigate(['/seller']);
          } else {
            this.router.navigate(['/products']);
          }
        } else {
          this.errorMessage = response.error || 'Invalid email or password!';
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.error || 'Invalid email or password. Please try again!';
      },
    });
  }
}
