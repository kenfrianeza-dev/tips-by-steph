export type CustomerView = {
  name: string;
  phone: string;
  email: string;
  points: number;
  lastVisit: string | null;
};

export type RecentScan = {
  key: string;
  customerId: string;
  name: string;
  stampedAt?: number;
  undone?: boolean;
};
