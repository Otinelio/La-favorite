export type OrderStatus = 'En attente' | 'En préparation' | 'Servi' | 'Annulé';
export type Order = {
  id: string;
  tableNumber: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  customerName: string;
  time: string;
  status: OrderStatus;
};

const KEY = 'lafavorite_orders';

export const ordersStore = {
  list(): Order[] {
    if (typeof window === 'undefined') return [];
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
  },
  save(orders: Order[]) {
    localStorage.setItem(KEY, JSON.stringify(orders));
  },
  add(o: Order) {
    const all = this.list();
    all.unshift(o);
    this.save(all);
  },
  updateStatus(id: string, status: OrderStatus) {
    const all = this.list().map((o) => (o.id === id ? { ...o, status } : o));
    this.save(all);
  },
};
