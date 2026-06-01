import { money } from "../models/sales.js";

function printWindow(title, html) {
  const win = window.open("", "_blank", "width=420,height=720");
  win.document.write(`<title>${title}</title><style>body{font-family:ui-monospace,Menlo,monospace;padding:18px;color:#111}h1,h2{text-align:center;margin:4px 0}.line{border-top:1px dashed #111;margin:12px 0}.row{display:flex;justify-content:space-between;margin:6px 0}small{display:block;text-align:center}</style>${html}`);
  win.document.close();
  win.print();
}

export function printKitchenTicket(hotel, order) {
  printWindow(`Kitchen #${order.number}`, `<h1>${hotel.name}</h1><h2>Kitchen Ticket #${order.number}</h2><small>Table ${order.tableNumber} · ${new Date(order.createdAt).toLocaleString()}</small><div class="line"></div>${order.items.map((item) => `<div><strong>${item.qty}x ${item.name}</strong><p>${item.variant} ${item.addons.map((a) => a.name).join(", ")}</p><em>${item.note || ""}</em></div>`).join("")}<div class="line"></div><p>${order.notes || ""}</p>`);
}

export function printBill(hotel, tableNumber, orders, totals) {
  printWindow(`Bill table ${tableNumber}`, `<h1>${hotel.name}</h1><h2>Final Bill</h2><small>Table ${tableNumber}</small><div class="line"></div>${orders.flatMap((order) => order.items).map((item) => `<div class="row"><span>${item.qty}x ${item.name}</span><strong>${money((item.price + item.addons.reduce((a, b) => a + b.price, 0)) * item.qty, hotel.currency)}</strong></div>`).join("")}<div class="line"></div><div class="row"><span>Subtotal</span><strong>${money(totals.subtotal, hotel.currency)}</strong></div><div class="row"><span>Tax</span><strong>${money(totals.tax, hotel.currency)}</strong></div><div class="row"><span>Service</span><strong>${money(totals.service, hotel.currency)}</strong></div><div class="row"><span>Total</span><strong>${money(totals.total, hotel.currency)}</strong></div>`);
}

export function printQr(hotel, table, code) {
  printWindow(`QR table ${table.number}`, `<h1>${hotel.name}</h1><h2>Table ${table.number}</h2><img style="width:240px;display:block;margin:16px auto" src="${code}" /><small>${location.origin}/${hotel.slug}/table/${table.number}</small>`);
}
