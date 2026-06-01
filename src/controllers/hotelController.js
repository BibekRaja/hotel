export function toggleHotel(state, setState, hotelId) {
  setState({ ...state, hotels: state.hotels.map((hotel) => hotel.id === hotelId ? { ...hotel, active: !hotel.active } : hotel) });
}

export function deleteHotel(state, setState, hotelId) {
  if (state.hotels.length <= 1) return;
  const remainingHotels = state.hotels.filter((hotel) => hotel.id !== hotelId);
  const fallbackHotel = remainingHotels[0];
  const deletingActiveHotel = state.activeHotelSlug === state.hotels.find((hotel) => hotel.id === hotelId)?.slug;
  setState({
    ...state,
    activeHotelSlug: deletingActiveHotel ? fallbackHotel.slug : state.activeHotelSlug,
    currentRole: state.session?.hotelId === hotelId ? "hotel-management" : state.currentRole,
    session: state.session?.hotelId === hotelId ? { type: "super", username: state.session.username } : state.session,
    hotels: remainingHotels,
    orders: state.orders.filter((order) => order.hotelId !== hotelId),
    activity: [`Deleted hotel ${state.hotels.find((hotel) => hotel.id === hotelId)?.name || ""}`, ...state.activity]
  });
}

export function updateHotelCredentials(state, setState, hotelId, credentialsPatch) {
  setState({
    ...state,
    hotels: state.hotels.map((hotel) =>
      hotel.id === hotelId
        ? { ...hotel, credentials: { ...hotel.credentials, ...credentialsPatch } }
        : hotel
    ),
    session:
      state.session?.type === "hotel" && state.session.hotelId === hotelId && credentialsPatch.username
        ? { ...state.session, username: credentialsPatch.username }
        : state.session
  });
}

export function toggleStaff(state, setState, hotelId, staffId) {
  setState({
    ...state,
    hotels: state.hotels.map((hotel) =>
      hotel.id === hotelId
        ? { ...hotel, staff: hotel.staff.map((staff) => staff.id === staffId ? { ...staff, active: !staff.active } : staff) }
        : hotel
    )
  });
}

export function addTable(state, setState, hotelId) {
  setState({ ...state, hotels: state.hotels.map((hotel) => hotel.id === hotelId ? { ...hotel, tables: [...hotel.tables, { id: `t${Date.now()}`, number: Math.max(...hotel.tables.map((t) => t.number), 0) + 1, status: "Available" }] } : hotel) });
}

export function updateTableNumber(state, setState, hotelId, tableId, number) {
  if (!Number.isFinite(number) || number < 1) return;
  setState({
    ...state,
    hotels: state.hotels.map((hotel) => {
      if (hotel.id !== hotelId) return hotel;
      const duplicate = hotel.tables.some((table) => table.id !== tableId && table.number === number);
      if (duplicate) return hotel;
      return { ...hotel, tables: hotel.tables.map((table) => table.id === tableId ? { ...table, number } : table) };
    })
  });
}

export function removeTable(state, setState, hotelId, tableId) {
  setState({
    ...state,
    hotels: state.hotels.map((hotel) => {
      if (hotel.id !== hotelId || hotel.tables.length <= 1) return hotel;
      return { ...hotel, tables: hotel.tables.filter((table) => table.id !== tableId) };
    })
  });
}
