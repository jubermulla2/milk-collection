import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Customer } from '../models/customer.model';

@Injectable({ providedIn: 'root' })
export class CustomerService {

  private customers: Customer[] = [];

  constructor() {
    for (let i = 1; i <= 40; i++) {
      this.customers.push({
        id: 100 + i,                       // internal DB id
        customerCode: `CUST-${i.toString().padStart(3, '0')}`, // UI id
        name: `Customer ${i}`,
        mobile: `9${Math.floor(100000000 + Math.random() * 900000000)}`,
        email: `customer${i}@example.com`
      });
    }
  }

  getCustomers(): Observable<Customer[]> {
    return of(this.customers);
  }

  getCustomerById(id: number): Observable<Customer | undefined> {
    return of(this.customers.find(c => c.id === id));
  }

  getCustomersPaged(params: {
    page: number;
    size: number;
    search?: string;
  }): Observable<any> {

    let data = [...this.customers];

    if (params.search) {
      const s = params.search.toLowerCase();
      data = data.filter(c =>
        c.customerCode.toLowerCase().includes(s) ||
        c.name.toLowerCase().includes(s)
      );
    }

    const start = params.page * params.size;
    const end = start + params.size;

    return of({
      data: data.slice(start, end),
      total: data.length
    });
  }

}
