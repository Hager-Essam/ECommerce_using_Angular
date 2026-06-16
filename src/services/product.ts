import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MockDataService } from './mock-data.service';

@Injectable({
  providedIn: 'root',
})
export class StaticData {
  
  constructor(private mockData: MockDataService) {}

  
  getAllPrds(): Observable<any[]> {
    return this.mockData.getAllProducts();
  }

  
  getPrdByid(id: string | number): Observable<any> {
    return this.mockData.getProductById(id);
  }


  deletePrdByid(pid: string | number): Observable<void> {
    return this.mockData.deleteProduct(pid);
  }


  filteredPrds(catName: string): Observable<any[]> {
    return this.mockData.getProductsByCategory(catName);
  }

 
  createPrd(prd: any): Observable<any> {
    prd.quantity = 0;
    return this.mockData.createProduct(prd);
  }

 
  editPrd(id: string | number, prdd: any): Observable<any> {
    return this.mockData.updateProduct(id, prdd);
  }

  updateProductStock(id: number | string, updatedProduct: any): Observable<any> {
    return this.mockData.updateProduct(id, updatedProduct);
  }
}