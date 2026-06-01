export function placeCustomerOrder(state, setState, { hotel, tableNumber, cart, note }) {
  const table = hotel.tables.find((t) => t.number === tableNumber) || hotel.tables[0];
  const orderNumber = String(1000 + state.orders.length + 1);
  const order = {
    id: `o${Date.now()}`,
    number: orderNumber,
    hotelId: hotel.id,
    tableId: table.id,
    tableNumber,
    status: hotel.settings.orderFlow === "kitchen" ? "New Order" : "New Order",
    approval: hotel.settings.orderFlow === "reception" ? "Pending" : "Accepted",
    createdAt: Date.now(),
    notes: note,
    items: cart,
    payment: null
  };
  setState({
    ...state,
    orders: [order, ...state.orders],
    hotels: state.hotels.map((h) => h.id === hotel.id ? { ...h, tables: h.tables.map((t) => t.id === table.id ? { ...t, status: "New Order" } : t) } : h),
    activity: [`Table ${tableNumber} placed order #${orderNumber}`, ...state.activity]
  });
}

export function updateOrder(state, setState, orderId, patch) {
  const nextOrders = state.orders.map((order) => order.id === orderId ? { ...order, ...patch } : order);
  setState({ ...state, orders: nextOrders, hotels: syncTableStatuses(state.hotels, nextOrders), activity: [`Order ${orderId} updated to ${patch.status || patch.approval}`, ...state.activity] });
}

export function closeBill(state, setState, hotel, tableNumber, tableOrders, method, discount) {
  if (!tableOrders.length) return;
  const paidIds = new Set(tableOrders.map((order) => order.id));
  const nextOrders = state.orders.map((order) => paidIds.has(order.id) ? { ...order, status: "Paid / Closed", payment: { method, paidAt: Date.now(), discount } } : order);
  setState({ ...state, orders: nextOrders, hotels: syncTableStatuses(state.hotels, nextOrders), activity: [`Table ${tableNumber} paid by ${method}`, ...state.activity] });
}

export function syncTableStatuses(hotels, orders) {
  return hotels.map((hotel) => ({
    ...hotel,
    tables: hotel.tables.map((table) => {
      const open = orders.filter((order) => order.hotelId === hotel.id && order.tableNumber === table.number && order.status !== "Paid / Closed" && order.status !== "Rejected");
      if (!open.length) return { ...table, status: "Available" };
      if (open.some((order) => order.status === "Waiting for Payment")) return { ...table, status: "Waiting for Payment" };
      if (open.some((order) => order.status === "Served")) return { ...table, status: "Served" };
      if (open.some((order) => order.status === "Preparing")) return { ...table, status: "Preparing" };
      return { ...table, status: "New Order" };
    })
  }));
}

export function statusClass(status) {
  if (["New Order", "Ordering"].includes(status)) return "green";
  if (["Preparing", "Served", "Waiting for Payment", "Ready"].includes(status)) return "yellow";
  if (["Paid / Closed", "Rejected"].includes(status)) return "red";
  return "neutral";
}
