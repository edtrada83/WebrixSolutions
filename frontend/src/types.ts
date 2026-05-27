export interface ServiceItem {
  id: number;
  name: string;
  description: string;
  price: number;
  estimate?: string;
  features?: string;
}

export interface BookingPayload {
  serviceId: number;
  date: string;
  time: string;
  notes?: string;
}
