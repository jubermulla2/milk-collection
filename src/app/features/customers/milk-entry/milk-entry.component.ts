import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';

import { CardModule } from 'primeng/card';
import { RadioButtonModule } from 'primeng/radiobutton';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';
import { MilkCollectionService } from '../services/milk-collection.service';
import { CustomerService } from '../services/customer.service';
import { LastMilkEntriesComponent } from '../last-milk-entries/last-milk-entries.component';

@Component({
  selector: 'app-milk-entry',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CardModule,
    RadioButtonModule,
    InputTextModule,
    InputNumberModule,
    ButtonModule,
    LastMilkEntriesComponent
  ],
  templateUrl: './milk-entry.component.html',
  styleUrl: './milk-entry.component.scss'
})
export class MilkEntryComponent implements OnInit {

  entries: any[] = [];
  todayEntryCount = 0;

  form = this.fb.group({
    customerNo: ['', Validators.required],
    customerName: [{ value: '', disabled: true }],
    milkType: ['Cow', Validators.required],
    shift: ['Morning', Validators.required],
    fat: [0, [Validators.min(0), Validators.max(20)]],
    rate: [{ value: 0, disabled: true }],
    liters: [0, [Validators.min(0)]],
    total: [{ value: 0, disabled: true }]
  });

  constructor(
    private fb: FormBuilder,
    private milkCollectionService: MilkCollectionService,
    private customeService: CustomerService
  ) { }

  ngOnInit(): void {
    // 🔥 Auto-calculate when fat or liters change
    this.form.get('fat')?.valueChanges.subscribe(() => this.calculate());
    this.form.get('liters')?.valueChanges.subscribe(() => this.calculate());
  }

  /* ===============================
     CUSTOMER LOOKUP
  ================================ */

  onCustomerIdBlur(): void {
    const customerNo = Number(this.form.get('customerNo')?.value);

    if (!customerNo) {
      this.form.patchValue({ customerName: '' });
      return;
    }

    this.customeService.getCustomerById(customerNo).subscribe(customer => {
      this.form.patchValue({
        customerName: customer?.name ?? 'Not Found'
      });
    });
  }

  /* ===============================
     CALCULATION
  ================================ */

  calculate(): void {
    const fat = Number(this.form.get('fat')?.value) || 0;
    const liters = Number(this.form.get('liters')?.value) || 0;

    const rate = this.milkCollectionService.getRateByFat(fat);
    const total = +(rate * liters).toFixed(2);

    this.form.patchValue({
      rate,
      total
    }, { emitEvent: false });
  }

  /* ===============================
     SUBMIT
  ================================ */

submit(): void {
  if (this.form.invalid) return;

  const entry = {
    ...this.form.getRawValue(),
    time: new Date().toLocaleTimeString()
  };

  // Add to top (keep last 5)
  this.entries = [entry, ...this.entries].slice(0, 5);

  // ✅ Increase total entry count
  this.todayEntryCount = this.todayEntryCount + 1;

  // Reset form (keep defaults)
  this.form.reset({
    customerNo: '',
    customerName: '',
    milkType: 'Cow',
    shift: 'Morning',
    fat: 0,
    rate: 0,
    liters: 0,
    total: 0
  });
}


  /* ===============================
     LIVE TOTAL (UI)
  ================================ */

  get liveTotal(): number {
    return Number(this.form.get('total')?.value) || 0;
  }

}
