import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { CalendarModule } from 'primeng/calendar';
import { ButtonModule } from 'primeng/button';
import { MilkCollectionService } from '../services/milk-collection.service';
import { TooltipModule } from 'primeng/tooltip';

// import { MilkCollectionService } from '../../core/services/milk-collection.service';

@Component({
  selector: 'app-all-milk-collection',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    InputTextModule,
    CalendarModule,
    ButtonModule,
    TooltipModule
  ],
  encapsulation: ViewEncapsulation.None,
  templateUrl: './all-milk-collection.component.html',
  styleUrls: ['./all-milk-collection.component.scss']
})
export class AllMilkCollectionComponent implements OnInit {

  records: any[] = [];
  totalRecords = 0;
  loading = false;

  // filters
  searchText = '';
  dateRange: Date[] | null = null;

  constructor(private service: MilkCollectionService) { }

  ngOnInit() {
    this.loadData(0);
  }

  /* =============================
     API CALL
  ============================== */
  loadData(first: number = 0) {
    this.loading = true;

    const page = first / 10;

    this.service.getAllCollections({
      page,
      size: 10,
      search: this.searchText,
      fromDate: this.dateRange?.[0],
      toDate: this.dateRange?.[1]
    }).subscribe((res: any) => {
      this.records = res.data;
      this.totalRecords = res.total;
      this.loading = false;
    });
  }

  /* =============================
     FILTER
  ============================== */
  applyFilter() {
    this.loadData(0);
  }

  clearFilter() {
    this.searchText = '';
    this.dateRange = null;
    this.loadData(0);
  }

  onPageChange(event: any) {
    this.loadData(event.first);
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
