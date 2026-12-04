import { Component, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Table, TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DialogService, DynamicDialogModule, DynamicDialogRef } from 'primeng/dynamicdialog';

import { Customer } from '../models/customer.model';
import { CustomerService } from '../services/customer.service';
import { AddCustomerDialogComponent } from '../add-customer-dialog/add-customer-dialog.component';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    DynamicDialogModule
  ],
  providers: [DialogService],
  encapsulation: ViewEncapsulation.None,
  templateUrl: './customer.component.html',
  styleUrls: ['./customer.component.scss']
})
export class CustomerComponent implements OnInit {

  customers: Customer[] = [];
  totalRecords = 0;
  loading = false;

  searchText = '';

  ref!: DynamicDialogRef;

  @ViewChild('dt') table!: Table;

  constructor(
    private customerService: CustomerService,
    private dialogService: DialogService
  ) { }

  /* ============================
     INIT
  ============================ */
  ngOnInit(): void {
    this.loadData(0);
  }

  /* ============================
     LOAD DATA (SERVER SIDE)
  ============================ */
  loadData(first: number = 0): void {
    this.loading = true;

    const page = first / 10;

    this.customerService.getCustomersPaged({
      page,
      size: 10,
      search: this.searchText
    }).subscribe(res => {
      this.customers = res.data;
      this.totalRecords = res.total;
      this.loading = false;
    });
  }

  /* ============================
     PAGINATION EVENT
  ============================ */
  onLazyLoad(event: any): void {
    this.loadData(event.first);
  }

  /* ============================
     SEARCH
  ============================ */
  applySearch(): void {
    this.loadData(0);
  }

  clear(): void {
    this.searchText = '';
    this.loadData(0);
  }

  /* ============================
     NEW CUSTOMER DIALOG
  ============================ */
  newCustomer(): void {
    this.ref = this.dialogService.open(AddCustomerDialogComponent, {
      header: 'New Customer',
      width: '420px',
      modal: true,
      closable: false
    });

    this.ref.onClose.subscribe(customer => {
      if (customer) {
        console.log('Customer added:', customer);

        // reload first page after add
        this.loadData(0);
      }
    });
  }

  onEdit(row: any): void {
    console.log('Edit clicked:', row);

    // future:
    // open dialog
    // navigate to edit page
    // load into form
  }

  onDelete(row: any): void {
    console.log('Delete clicked:', row);

    // future:
    // confirmation dialog
    // API delete call
  }
}
