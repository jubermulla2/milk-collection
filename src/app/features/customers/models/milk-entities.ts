export interface Customer {
  id: number;
  name: string;
}

export interface FatRate {
  min: number;
  max: number;
  rate: number;
}

export interface MilkEntry {
  customerId: number;
  customerName: string;
  fat: number;
  liters: number;
  ratePerLiter: number;
  totalAmount: number;
  date: string;
}
