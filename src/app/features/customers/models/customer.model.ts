export interface Customer {
  id: number;           // internal DB id
  customerCode: string; // UI / business id
  name: string;
  mobile: string;
  email: string;
}
