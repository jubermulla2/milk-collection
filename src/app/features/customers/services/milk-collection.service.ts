import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { FatRate, MilkEntry } from '../models/milk-entities';

@Injectable({ providedIn: 'root' })
export class MilkCollectionService {

  /* ---------------- FAT RATE MOCK ---------------- */
  private fatRates: FatRate[] = [
    { min: 0.0, max: 3.9, rate: 26 },
    { min: 4.0, max: 4.9, rate: 30 },
    { min: 5.0, max: 5.9, rate: 34 },
    { min: 6.0, max: 6.9, rate: 38 },
    { min: 7.0, max: 7.9, rate: 42 },
    { min: 8.0, max: 20.0, rate: 48 }
  ];

  /* ---------------- MOCK COLLECTION DATA ---------------- */
  private mockCollections: any[] = Array.from({ length: 75 }, (_, i) => {
    const fat = +(Math.random() * 5 + 3).toFixed(1);
    const rate = this.getRateByFat(fat);
    const liters = +(Math.random() * 20).toFixed(1);

    return {
      entryId: i + 1,
      customerId: 'CUST-' + (100 + i),
      customerName: `Customer ${i + 1}`,
      milkType: i % 2 ? 'Cow' : 'Buffalo',
      shift: i % 2 ? 'Morning' : 'Evening',
      date: new Date(2025, 0, (i % 28) + 1),
      liters,
      fat,
      rate,
      total: +(liters * rate).toFixed(2),
      updatedAt: new Date()
    };
  });

  /* ---------------- RATE LOGIC ---------------- */
  getRateByFat(fat: number): number {
    const slab = this.fatRates.find(r => fat >= r.min && fat <= r.max);
    return slab ? slab.rate : 0;
  }

  /* ---------------- SAVE ENTRY ---------------- */
  saveMilkEntry(entry: MilkEntry): Observable<any> {
    console.log('Milk Entry Saved 👉', entry);
    return of({ success: true });
  }

  /* ======================================================
     GET ALL COLLECTIONS (MOCK PAGINATION + FILTER)
  ====================================================== */
  getAllCollections(params: {
    page: number;
    size: number;
    search?: string;
    fromDate?: Date;
    toDate?: Date;
  }): Observable<any> {

    let data = [...this.mockCollections];

    /* -------- SEARCH FILTER -------- */
    if (params.search) {
      const s = params.search.toLowerCase();

      data = data.filter(d =>
        d.customerId.toLowerCase().includes(s) ||
        d.customerName.toLowerCase().includes(s)
      );
    }

    /* -------- DATE FILTER -------- */
    if (params.fromDate && params.toDate) {
      const from = new Date(params.fromDate).setHours(0,0,0,0);
      const to = new Date(params.toDate).setHours(23,59,59,999);

      data = data.filter(d => {
        const dt = new Date(d.date).getTime();
        return dt >= from && dt <= to;
      });
    }

    /* -------- SORT LATEST FIRST -------- */
    data.sort((a, b) => b.entryId - a.entryId);

    /* -------- PAGINATION -------- */
    const start = params.page * params.size;
    const end = start + params.size;

    const paged = data.slice(start, end);

    return of({
      data: paged,
      total: data.length
    });
  }
}
