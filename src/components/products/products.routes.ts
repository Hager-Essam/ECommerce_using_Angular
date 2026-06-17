import { Routes } from '@angular/router';
import { MainLayout } from '../main-layout/main-layout';
import { ProductList } from '../product-list/product-list';
import { SubmitProductComponent } from '../submit-product/submit-product';
import { ProductDetailsComponent } from '../product-details/product-details';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';

// Guard that allows sellers and admins
const sellerOrAdminGuard = () => {
  const userService = inject(UserService);
  const router = inject(Router);
  const user = userService.currentUser();
  
  if (user && (user.role === 'seller' || user.role === 'admin')) {
    return true;
  }
  
  router.navigate(['/login']);
  return false;
};

export const productsRoutes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', component: ProductList },
      { path: 'add', component: SubmitProductComponent, canActivate: [sellerOrAdminGuard] },
      { path: 'edit/:id', component: SubmitProductComponent, canActivate: [sellerOrAdminGuard] },
      { path: ':id', component: ProductDetailsComponent },
    ],
  },
];