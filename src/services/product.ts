import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})
export class StaticData {
  
  constructor(private api: ApiService) {}

  
  getAllPrds(): Observable<any[]> {
    return this.api.getProducts().pipe(
      map(response => response.products || response)
    );
  }

  
  getPrdByid(id: string | number): Observable<any> {
    return this.api.getProductById(id.toString()).pipe(
      map(response => response.product || response)
    );
  }


  deletePrdByid(pid: string | number): Observable<void> {
    return this.api.deleteProduct(pid.toString()).pipe(
      map(() => undefined)
    );
  }


  filteredPrds(catName: string): Observable<any[]> {
    if (catName === 'all' || catName === '') {
      return this.getAllPrds();
    }
    return this.api.getProductsByCategory(catName).pipe(
      map(response => response.products || response)
    );
  }

 
  createPrd(prd: any): Observable<any> {
    prd.quantity = 0;
    return this.api.createProduct(prd).pipe(
      map(response => response.product || response)
    );
  }

 
  editPrd(id: string | number, prdd: any): Observable<any> {
    return this.api.updateProduct(id.toString(), prdd).pipe(
      map(response => response.product || response)
    );
  }

  updateProductStock(id: number | string, updatedProduct: any): Observable<any> {
    return this.api.updateProduct(id.toString(), updatedProduct).pipe(
      map(response => response.product || response)
    );
  }
}