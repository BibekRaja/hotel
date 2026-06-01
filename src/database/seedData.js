
export const initialState = {
  currentRole: "super",
  activeHotelSlug: "blue-orchid",
  orderFlow: "reception",
  darkMode: false,
  session: null,
  superAdmin: {
    username: "superadmin",
    password: "super123"
  },
  hotels: [
    {
      id: "h1",
      name: "Blue Orchid Hotel",
      slug: "blue-orchid",
      logo: "BO",
      address: "Lakeside Avenue, Pokhara",
      phone: "+977 61 400 200",
      currency: "USD",
      tax: 0.08,
      serviceCharge: 0.1,
      active: true,
      subscription: "Business",
      credentials: { username: "blueadmin", password: "blue123" },
      settings: { orderFlow: "reception", sound: true },
      tables: [
        { id: "t1", number: 1, status: "Available" },
        { id: "t2", number: 2, status: "New Order" },
        { id: "t3", number: 3, status: "Preparing" },
        { id: "t4", number: 4, status: "Waiting for Payment" },
        { id: "t12", number: 12, status: "Ordering" }
      ],
      categories: [
        { id: "c1", name: "Breakfast", sort: 1 },
        { id: "c2", name: "Mains", sort: 2 },
        { id: "c3", name: "Drinks", sort: 3 }
      ],
      menu: [
        {
          id: "m1",
          categoryId: "c1",
          name: "Masala Omelette",
          description: "Three eggs, garden herbs, toast",
          price: 6.5,
          available: true,
          image: "/food/omelette.png",
          variants: [{ name: "Regular", price: 6.5 }, { name: "Large", price: 8 }],
          addons: [{ name: "Extra cheese", price: 1 }, { name: "Hash browns", price: 2 }]
        },
        {
          id: "m2",
          categoryId: "c2",
          name: "Himalayan Thali",
          description: "Rice, lentils, vegetables, pickle, curry",
          price: 12,
          available: true,
          image: "/food/thali.png",
          variants: [{ name: "Veg", price: 12 }, { name: "Chicken", price: 15 }],
          addons: [{ name: "Extra rice", price: 1.5 }, { name: "Gundruk soup", price: 2 }]
        },
        {
          id: "m3",
          categoryId: "c2",
          name: "Wood-Fired Margherita",
          description: "Tomato, basil, mozzarella",
          price: 11,
          available: false,
          image: "/food/pizza.png",
          variants: [{ name: "10 inch", price: 11 }, { name: "14 inch", price: 16 }],
          addons: [{ name: "Olives", price: 1 }, { name: "Chili oil", price: 0.5 }]
        },
        {
          id: "m4",
          categoryId: "c3",
          name: "Mint Lemon Cooler",
          description: "Fresh lemon, mint, soda",
          price: 4.5,
          available: true,
          image: "/food/cooler.png",
          variants: [{ name: "Glass", price: 4.5 }, { name: "Pitcher", price: 12 }],
          addons: [{ name: "Less sugar", price: 0 }, { name: "Ginger", price: 0.5 }]
        }
      ],
      staff: [
        { id: "s1", name: "Asha Rai", role: "Reception Staff", active: true },
        { id: "s2", name: "Nabin Gurung", role: "Kitchen Staff", active: true }
      ]
    },
    {
      id: "h2",
      name: "Summit Garden Inn",
      slug: "summit-garden",
      logo: "SG",
      address: "Airport Road, Kathmandu",
      phone: "+977 1 500 118",
      currency: "USD",
      tax: 0.05,
      serviceCharge: 0.08,
      active: true,
      subscription: "Starter",
      credentials: { username: "summitadmin", password: "summit123" },
      settings: { orderFlow: "kitchen", sound: true },
      tables: [
        { id: "t1", number: 1, status: "Available" },
        { id: "t2", number: 2, status: "Served" }
      ],
      categories: [{ id: "c1", name: "All Day", sort: 1 }],
      menu: [
        {
          id: "m10",
          categoryId: "c1",
          name: "Club Sandwich",
          description: "Chicken, egg, greens, fries",
          price: 9,
          available: true,
          image: "/food/sandwich.png",
          variants: [{ name: "Classic", price: 9 }],
          addons: [{ name: "Extra fries", price: 2 }]
        }
      ],
      staff: []
    },
    {
      id: "h3",
      name: "Riverstone Lodge",
      slug: "riverstone",
      logo: "RL",
      address: "Riverside Road, Chitwan",
      phone: "+977 56 700 044",
      currency: "USD",
      tax: 0.07,
      serviceCharge: 0.1,
      active: false,
      subscription: "Paused",
      credentials: { username: "riveradmin", password: "river123" },
      settings: { orderFlow: "reception", sound: false },
      tables: [{ id: "t1", number: 1, status: "Available" }],
      categories: [{ id: "c1", name: "Local", sort: 1 }],
      menu: [],
      staff: []
    }
  ],
  orders: [
    {
      id: "o1001",
      number: "1001",
      hotelId: "h1",
      tableId: "t2",
      tableNumber: 2,
      status: "New Order",
      approval: "Pending",
      createdAt: Date.now() - 1000 * 60 * 8,
      notes: "No chili on one thali",
      items: [
        { itemId: "m2", name: "Himalayan Thali", variant: "Chicken", qty: 2, price: 15, addons: [{ name: "Extra rice", price: 1.5 }], note: "One mild" },
        { itemId: "m4", name: "Mint Lemon Cooler", variant: "Glass", qty: 2, price: 4.5, addons: [], note: "" }
      ],
      payment: null
    },
    {
      id: "o1002",
      number: "1002",
      hotelId: "h1",
      tableId: "t4",
      tableNumber: 4,
      status: "Waiting for Payment",
      approval: "Accepted",
      createdAt: Date.now() - 1000 * 60 * 35,
      notes: "",
      items: [{ itemId: "m1", name: "Masala Omelette", variant: "Large", qty: 1, price: 8, addons: [{ name: "Hash browns", price: 2 }], note: "" }],
      payment: null
    },
    {
      id: "o0999",
      number: "0999",
      hotelId: "h1",
      tableId: "t3",
      tableNumber: 3,
      status: "Paid / Closed",
      approval: "Accepted",
      createdAt: Date.now() - 1000 * 60 * 60 * 24 * 2,
      notes: "",
      items: [
        { itemId: "m2", name: "Himalayan Thali", variant: "Veg", qty: 3, price: 12, addons: [], note: "" },
        { itemId: "m4", name: "Mint Lemon Cooler", variant: "Glass", qty: 3, price: 4.5, addons: [], note: "" }
      ],
      payment: { method: "Cash", paidAt: Date.now() - 1000 * 60 * 60 * 24 * 2, discount: 4 }
    },
    {
      id: "o0998",
      number: "0998",
      hotelId: "h2",
      tableId: "t2",
      tableNumber: 2,
      status: "Paid / Closed",
      approval: "Accepted",
      createdAt: Date.now() - 1000 * 60 * 60 * 24 * 9,
      notes: "",
      items: [{ itemId: "m10", name: "Club Sandwich", variant: "Classic", qty: 5, price: 9, addons: [{ name: "Extra fries", price: 2 }], note: "" }],
      payment: { method: "Card", paidAt: Date.now() - 1000 * 60 * 60 * 24 * 9, discount: 0 }
    },
    {
      id: "o0997",
      number: "0997",
      hotelId: "h1",
      tableId: "t1",
      tableNumber: 1,
      status: "Paid / Closed",
      approval: "Accepted",
      createdAt: Date.now() - 1000 * 60 * 60 * 24 * 33,
      notes: "",
      items: [{ itemId: "m1", name: "Masala Omelette", variant: "Regular", qty: 8, price: 6.5, addons: [{ name: "Extra cheese", price: 1 }], note: "" }],
      payment: { method: "Online", paidAt: Date.now() - 1000 * 60 * 60 * 24 * 33, discount: 5 }
    }
  ],
  activity: [
    "Super Admin activated Blue Orchid Hotel",
    "Asha Rai accepted order #1001",
    "Kitchen marked table 3 as preparing"
  ]
};
