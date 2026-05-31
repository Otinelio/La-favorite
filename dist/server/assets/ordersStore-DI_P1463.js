const KEY = "lafavorite_orders";
const ordersStore = {
  list() {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(localStorage.getItem(KEY) || "[]");
    } catch {
      return [];
    }
  },
  save(orders) {
    localStorage.setItem(KEY, JSON.stringify(orders));
  },
  add(o) {
    const all = this.list();
    all.unshift(o);
    this.save(all);
  },
  updateStatus(id, status) {
    const all = this.list().map((o) => o.id === id ? { ...o, status } : o);
    this.save(all);
  }
};
export {
  ordersStore as o
};
