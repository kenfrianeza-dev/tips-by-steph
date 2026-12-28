export type ReservationListItem = {
  id: string;
  status: string;
  service: string;
  customer: {
    id: string;
    name: string;
    phone: string;
    email: string;
  };
  scheduleLabel: string;
  createdLabel: string;
  proofUrl: string | null;
};
