import { Component, OnInit, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterLink], 
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductDetailsComponent implements OnInit {
  product = signal<any>(null);
  
  private route = inject(ActivatedRoute);
  private api = inject(ApiService);
  private userService = inject(UserService);

  isAdmin = this.userService.isAdmin;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id'); 
    if (id) {
      this.api.getProductById(id).subscribe({
        next: (response) => {
          const product = response.product || response;
          this.product.set(product);
          console.log('Product details loaded successfully! 🎉', product);
        },
        error: (err) => console.error('Error fetching product details:', err)
      });
    }
  }
}