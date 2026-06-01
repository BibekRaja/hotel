export const money = (value, currency = "USD") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency }).format(value);

export function orderSubtotal(order) {
  return order.items.reduce((sum, item) => {
    const addons = item.addons.reduce((a, addon) => a + addon.price, 0);
    return sum + (item.price + addons) * item.qty;
  }, 0);
}

export function totalsForOrders(hotel, orders, discount = 0) {
  const subtotal = orders.reduce((sum, order) => sum + orderSubtotal(order), 0);
  const tax = subtotal * hotel.tax;
  const service = subtotal * hotel.serviceCharge;
  return { subtotal, tax, service, discount, total: Math.max(0, subtotal + tax + service - discount) };
}

export function paidOrderTotal(order, hotel) {
  const discount = order.payment?.discount || 0;
  return totalsForOrders(hotel, [order], discount).total;
}

export function formatDateInput(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function daysBetween(start, end) {
  if (!start || !end) return 1;
  const startDate = new Date(`${start}T00:00:00`);
  const endDate = new Date(`${end}T00:00:00`);
  return Math.round((endDate - startDate) / 86400000);
}

function getRangeFromFilter(filter) {
  const end = filter.end ? new Date(`${filter.end}T23:59:59`) : new Date();
  const days = filter.mode === "custom" ? Math.max(1, Math.min(90, daysBetween(filter.start, filter.end) + 1)) : Number(filter.mode);
  const start = new Date(end);
  start.setDate(end.getDate() - days + 1);
  start.setHours(0, 0, 0, 0);
  return { start, end, days };
}

export function buildSalesAnalytics(state, filter, hotelId = null) {
  const { start, end, days } = getRangeFromFilter(filter);
  const paidOrders = state.orders.filter((order) => {
    if (!order.payment?.paidAt) return false;
    if (hotelId && order.hotelId !== hotelId) return false;
    const paidAt = new Date(order.payment.paidAt);
    return paidAt >= start && paidAt <= end;
  });
  const buckets = Array.from({ length: days }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return { key: formatDateInput(date), label: date.toLocaleDateString([], { month: "short", day: "numeric" }), sales: 0, orders: 0 };
  });
  paidOrders.forEach((order) => {
    const hotel = state.hotels.find((item) => item.id === order.hotelId);
    if (!hotel) return;
    const key = formatDateInput(new Date(order.payment.paidAt));
    const bucket = buckets.find((item) => item.key === key);
    if (!bucket) return;
    bucket.sales += paidOrderTotal(order, hotel);
    bucket.orders += 1;
  });
  const totalSales = buckets.reduce((sum, item) => sum + item.sales, 0);
  const totalOrders = buckets.reduce((sum, item) => sum + item.orders, 0);
  return { buckets, totalSales, totalOrders, averageSale: totalOrders ? totalSales / totalOrders : 0 };
}
