import { JsonPipe, CommonModule } from '@angular/common'; 
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router'; 
import { passwordMatched } from '../../CrossFieldValidation/passwordMatched';
import { UserService } from '../../services/user.service';
import { ApiService } from '../../services/api.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe, RouterLink, CommonModule], 
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css',
})
export class SignUp {
  userRegister: FormGroup;
  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  private userService = inject(UserService);
  private router = inject(Router);
  private toastService = inject(ToastService);

  constructor() {
    this.userRegister = this.fb.group(
      {
        fullName: ['', [Validators.required, Validators.pattern('[A-Za-z\\s]{3,}')]],
        email: ['', [Validators.required, Validators.email]],
        address: this.fb.group({
          city: ['', [Validators.required]],  
          street: ['', [Validators.required]],
        }),
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmedPassword: ['', [Validators.required]],
        gender: ['', [Validators.required]],
        role: ['customer', [Validators.required]], // Default to customer
        referral: [''],
        otherReferral: [''],
      },
      { validators: [passwordMatched()] }, 
    );
  }

  get fullName() { return this.userRegister.get('fullName'); }
  get email() { return this.userRegister.get('email'); }
  get city() { return this.userRegister.get('address.city'); }
  get street() { return this.userRegister.get('address.street'); }
  get password() { return this.userRegister.get('password'); }
  get confirmedPassword() { return this.userRegister.get('confirmedPassword'); }
  get gender() { return this.userRegister.get('gender'); }
  get role() { return this.userRegister.get('role'); }
  get referral() { return this.userRegister.get('referral'); }
  get otherReferral() { return this.userRegister.get('otherReferral'); }

  updateReferral(){
    if(this.referral?.value === "other"){
      this.otherReferral?.setValidators([Validators.required])
    }else{
      this.otherReferral?.clearValidators()
    }
    this.otherReferral?.updateValueAndValidity({emitEvent:false})
  }

  onSubmit() {
    if (this.userRegister.valid) {
      const formValue = this.userRegister.value;
      const addressStr = `${formValue.address.street}, ${formValue.address.city}`;
      
      const registrationData = {
        email: formValue.email,
        password: formValue.password,
        fullName: formValue.fullName,
        address: addressStr,
        role: formValue.role || 'customer' // Use selected role
      };

      this.api.register(registrationData).subscribe({
        next: (response) => {
          const roleLabel = formValue.role === 'admin' ? 'Admin' : 
                           formValue.role === 'seller' ? 'Seller' : 'Customer';
          this.toastService.show(`${roleLabel} account created successfully! Please login.`, 'success');
          console.log('User registered successfully:', response);
          this.router.navigate(['/login']);
        },
        error: (err: any) => {
          console.error('Registration error:', err);
          const errorMsg = err.error?.error || 'Registration failed. Please try again.';
          this.toastService.show(errorMsg, 'error');
        }
      });
    } else {
      this.userRegister.markAllAsTouched();
      this.toastService.show('Please fill all required fields correctly.', 'warning');
    }
  } 
}