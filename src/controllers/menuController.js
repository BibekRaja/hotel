export function toggleItem(state, setState, hotelId, itemId) {
  setState({ ...state, hotels: state.hotels.map((hotel) => hotel.id === hotelId ? { ...hotel, menu: hotel.menu.map((item) => item.id === itemId ? { ...item, available: !item.available } : item) } : hotel) });
}

export function updateCategory(state, setState, hotelId, categoryId, patch) {
  setState({
    ...state,
    hotels: state.hotels.map((hotel) =>
      hotel.id === hotelId
        ? { ...hotel, categories: hotel.categories.map((category) => category.id === categoryId ? { ...category, ...patch } : category) }
        : hotel
    )
  });
}

export function updateMenuItem(state, setState, hotelId, itemId, patch) {
  setState({
    ...state,
    hotels: state.hotels.map((hotel) =>
      hotel.id === hotelId
        ? {
          ...hotel,
          menu: hotel.menu.map((item) =>
            item.id === itemId
              ? {
                ...item,
                ...patch,
                variants: patch.price !== undefined ? item.variants.map((variant, index) => index === 0 ? { ...variant, price: patch.price } : variant) : item.variants
              }
              : item
          )
        }
        : hotel
    )
  });
}

export function addMenuItem(state, setState, hotelId, categoryId) {
  setState({ ...state, hotels: state.hotels.map((hotel) => hotel.id === hotelId ? { ...hotel, menu: [...hotel.menu, { id: `m${Date.now()}`, categoryId: categoryId || hotel.categories[0]?.id || "c1", name: "New menu item", description: "Add description", price: 8, available: true, image: "/food/thali.png", variants: [{ name: "Regular", price: 8 }], addons: [] }] } : hotel) });
}

export function duplicateMenuItem(state, setState, hotelId, itemId) {
  setState({
    ...state,
    hotels: state.hotels.map((hotel) => {
      if (hotel.id !== hotelId) return hotel;
      const item = hotel.menu.find((entry) => entry.id === itemId);
      if (!item) return hotel;
      return { ...hotel, menu: [...hotel.menu, { ...item, id: `m${Date.now()}`, name: `${item.name} Copy` }] };
    })
  });
}

export function removeMenuItem(state, setState, hotelId, itemId) {
  setState({
    ...state,
    hotels: state.hotels.map((hotel) =>
      hotel.id === hotelId ? { ...hotel, menu: hotel.menu.filter((item) => item.id !== itemId) } : hotel
    )
  });
}
