import { initialState } from "./seedData.js";

export const STORAGE_KEY = "hotelqr-saas-state-v5";

export function normalizeState(saved) {
  const savedOrders = saved.orders || initialState.orders;
  const seededPaidOrders = initialState.orders.filter((order) => order.payment?.paidAt);
  const missingSeededPaidOrders = seededPaidOrders.filter((seedOrder) =>
    !savedOrders.some((order) => order.id === seedOrder.id)
  );
  return {
    ...initialState,
    ...saved,
    session: saved.session || null,
    superAdmin: saved.superAdmin || initialState.superAdmin,
    orders: [...savedOrders, ...missingSeededPaidOrders],
    hotels: (saved.hotels || initialState.hotels).map((hotel, index) => ({
      ...hotel,
      credentials:
        hotel.credentials ||
        initialState.hotels[index]?.credentials || {
          username: `${hotel.slug || "hotel"}admin`,
          password: "hotel123"
        }
    }))
  };
}

export function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? normalizeState(JSON.parse(saved)) : initialState;
  } catch {
    return initialState;
  }
}

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
