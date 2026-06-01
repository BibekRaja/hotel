import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import {
  ArrowUp,
  BarChart3,
  Bell,
  Building2,
  Check,
  ChefHat,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  CreditCard,
  Eye,
  FileText,
  Hotel,
  KeyRound,
  Lock,
  LogOut,
  Minus,
  Moon,
  Plus,
  Printer,
  QrCode,
  ReceiptText,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Sun,
  Table2,
  Trash2,
  User,
  UserCog,
  Users,
  Utensils,
  X
} from "lucide-react";
import { loadState, saveState } from "../database/storage.js";
import { buildSalesAnalytics, daysBetween, formatDateInput, money, orderSubtotal, totalsForOrders } from "../models/sales.js";
import { addTable, deleteHotel, removeTable, toggleHotel, toggleStaff, updateHotelCredentials, updateTableNumber } from "../controllers/hotelController.js";
import { addMenuItem, duplicateMenuItem, removeMenuItem, toggleItem, updateCategory, updateMenuItem } from "../controllers/menuController.js";
import { closeBill, placeCustomerOrder, statusClass, updateOrder } from "../controllers/orderController.js";
import { printBill, printKitchenTicket, printQr } from "../utils/print.js";

function App() {
  const [state, setState] = useState(loadState);
  const [route, setRoute] = useState(() => parseRoute(location.pathname));
  const [selectedTable, setSelectedTable] = useState(2);
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const activeHotel = state.hotels.find((hotel) => hotel.slug === state.activeHotelSlug) || state.hotels[0];

  useEffect(() => saveState(state), [state]);
  useEffect(() => {
    const onPop = () => setRoute(parseRoute(location.pathname));
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, []);
  useEffect(() => {
    document.body.classList.toggle("dark", state.darkMode);
  }, [state.darkMode]);

  const updateState = (updater) => setState((current) => (typeof updater === "function" ? updater(current) : updater));
  const navigate = (path) => {
    history.pushState(null, "", path);
    setRoute(parseRoute(path));
    scrollTo({ top: 0, behavior: "smooth" });
  };

  if (route.customer) {
    const hotel = state.hotels.find((h) => h.slug === route.slug);
    return (
      <CustomerMenu
        hotel={hotel}
        tableNumber={route.tableNumber}
        cart={cart}
        setCart={setCart}
        cartOpen={cartOpen}
        setCartOpen={setCartOpen}
        placeOrder={(payload) => placeCustomerOrder(state, updateState, payload)}
      />
    );
  }

  if (route.home) {
    return <HomePage navigate={navigate} />;
  }

  if (route.login) {
    return <LoginPage state={state} setState={setState} navigate={navigate} />;
  }

  if (!state.session) {
    return <LoginPage state={state} setState={setState} navigate={navigate} />;
  }

  return (
    <div className="app-shell">
      <Sidebar state={state} setState={setState} navigate={navigate} />
      <main className="workspace">
        <Topbar state={state} setState={setState} hotel={activeHotel} />
        {state.currentRole === "super" && <SuperAdmin state={state} setState={setState} setSelectedTable={setSelectedTable} />}
        {state.currentRole === "hotel-management" && <HotelManagement state={state} setState={setState} />}
        {state.currentRole === "hotel" && <HotelAdmin state={state} setState={setState} hotel={activeHotel} navigate={navigate} />}
        {state.currentRole === "reception" && (
          <Reception state={state} setState={setState} hotel={activeHotel} selectedTable={selectedTable} setSelectedTable={setSelectedTable} />
        )}
        {state.currentRole === "kitchen" && <Kitchen state={state} setState={setState} hotel={activeHotel} />}
        {state.currentRole === "menu" && <MenuManager state={state} setState={setState} hotel={activeHotel} />}
        {state.currentRole === "hotel-profile" && <HotelProfile state={state} setState={setState} hotel={activeHotel} />}
      </main>
    </div>
  );
}

function parseRoute(path) {
  const match = path.match(/^\/([^/]+)\/table\/(\d+)/);
  if (match) return { customer: true, slug: match[1], tableNumber: Number(match[2]) };
  if (path === "/" || path === "") return { home: true };
  if (path === "/login") return { login: true };
  return { app: true };
}

function HomePage({ navigate }) {
  return (
    <main className="home-page">
      <section className="home-hero">
        <nav className="home-nav">
          <button className="brand home-brand" onClick={() => navigate("/")}>
            <span className="brand-mark">HQ</span>
            <span>
              <strong>HotelQR</strong>
              <small>QR food ordering SaaS</small>
            </span>
          </button>
          <button onClick={() => navigate("/login")}><Lock size={17} /> Login</button>
        </nav>
        <div className="home-copy">
          <p className="eyebrow">Multi-hotel QR ordering</p>
          <h1>HotelQR</h1>
          <p>Run QR menus, table orders, reception billing, kitchen tickets, hotel staff, and super-admin hotel management from one clean web system.</p>
          <div className="home-actions">
            <button onClick={() => navigate("/login")}><ShieldCheck size={18} /> Start login</button>
            <button className="ghost light" onClick={() => navigate("/blue-orchid/table/12")}><QrCode size={18} /> View sample QR menu</button>
          </div>
        </div>
      </section>
      <section className="home-band">
        <div className="home-feature-grid">
          <div>
            <Utensils size={24} />
            <strong>QR Menu Ordering</strong>
            <p>Guests scan a table QR, add items, expand the cart, and place orders without login.</p>
          </div>
          <div>
            <ReceiptText size={24} />
            <strong>Reception Billing</strong>
            <p>Merge unpaid table orders, add discounts, select payments, and print final bills.</p>
          </div>
          <div>
            <ChefHat size={24} />
            <strong>Kitchen Tickets</strong>
            <p>Incoming orders show table, notes, quantities, and browser-print kitchen tickets.</p>
          </div>
        </div>
      </section>
      <section className="pricing-section">
        <div>
          <p className="eyebrow">Simple pricing</p>
          <h2>One plan for hotels</h2>
        </div>
        <article className="pricing-card">
          <span>HotelQR Monthly</span>
          <strong>Rs 5000</strong>
          <small>per month</small>
          <ul>
            <li>Hotel dashboard</li>
            <li>QR table menus</li>
            <li>Reception and kitchen views</li>
            <li>Sales reports and staff tools</li>
          </ul>
          <button onClick={() => navigate("/login")}><Lock size={17} /> Login to continue</button>
        </article>
      </section>
    </main>
  );
}

function LoginPage({ state, setState, navigate }) {
  const [mode, setMode] = useState("hotel");
  const [username, setUsername] = useState("blueadmin");
  const [password, setPassword] = useState("blue123");
  const [error, setError] = useState("");

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError("");
    setUsername(nextMode === "super" ? state.superAdmin.username : state.hotels[0]?.credentials.username || "");
    setPassword(nextMode === "super" ? state.superAdmin.password : state.hotels[0]?.credentials.password || "");
  };

  const submit = (event) => {
    event.preventDefault();
    if (mode === "super") {
      if (username === state.superAdmin.username && password === state.superAdmin.password) {
        setState({ ...state, session: { type: "super", username }, currentRole: "super" });
        navigate("/app");
        return;
      }
      setError("Super admin username or password is incorrect.");
      return;
    }

    const hotel = state.hotels.find((item) => item.credentials.username === username);
    if (hotel && hotel.credentials.password === password && hotel.active) {
      setState({ ...state, session: { type: "hotel", hotelId: hotel.id, username }, currentRole: "hotel", activeHotelSlug: hotel.slug });
      navigate("/app");
      return;
    }
    if (hotel && !hotel.active) {
      setError("This hotel account is disabled by the super admin.");
      return;
    }
    setError("Hotel username or password is incorrect.");
  };

  return (
    <main className="login-page">
      <section className="login-panel">
        <div className="brand login-brand">
          <span className="brand-mark">HQ</span>
          <span>
            <strong>HotelQR</strong>
            <small>Secure dashboard login</small>
          </span>
        </div>
        <div className="login-tabs">
          <button className={mode === "hotel" ? "active" : ""} onClick={() => switchMode("hotel")}><Hotel size={17} /> Hotel</button>
          <button className={mode === "super" ? "active" : ""} onClick={() => switchMode("super")}><ShieldCheck size={17} /> Super Admin</button>
        </div>
        <form className="login-form" onSubmit={submit}>
          <label>Username<input value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" /></label>
          <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" /></label>
          {error && <p className="form-error">{error}</p>}
          <button className="place-order"><Lock size={18} /> Login</button>
        </form>
        <div className="login-hints">
          <strong>Demo accounts</strong>
          <span>Super: {state.superAdmin.username} / {state.superAdmin.password}</span>
          {state.hotels.slice(0, 2).map((hotel) => (
            <span key={hotel.id}>{hotel.name}: {hotel.credentials.username} / {hotel.credentials.password}</span>
          ))}
        </div>
      </section>
    </main>
  );
}

function Sidebar({ state, setState, navigate }) {
  const isSuperPlatform = state.session?.type === "super" && !state.session?.hotelId;
  const roles = isSuperPlatform
    ? [
      ["super", ShieldCheck, "Super Admin"],
      ["hotel-management", Hotel, "Hotel Management"]
    ]
    : [
      ["hotel", Hotel, "Hotel Admin"],
      ["reception", ReceiptText, "Reception"],
      ["kitchen", ChefHat, "Kitchen"],
      ["menu", Utensils, "Menu"],
      ["hotel-profile", UserCog, "Hotel Profile"]
    ];
  const hotelChoices = state.session?.hotelId ? state.hotels.filter((hotel) => hotel.id === state.session.hotelId) : state.hotels;
  const returnToSuper = () => setState({ ...state, session: { type: "super", username: state.session.username }, currentRole: "super" });
  return (
    <aside className="sidebar">
      <button className="brand" onClick={() => navigate("/app")}>
        <span className="brand-mark">HQ</span>
        <span>
          <strong>HotelQR</strong>
          <small>Multi-hotel ordering</small>
        </span>
      </button>
      <nav>
        {roles.map(([role, Icon, label]) => (
          <button key={role} className={state.currentRole === role ? "active" : ""} onClick={() => setState({ ...state, currentRole: role })}>
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
      {!isSuperPlatform && (
        <div className="hotel-switcher">
          <label>Hotel</label>
          <select value={state.activeHotelSlug} disabled={Boolean(state.session?.hotelId)} onChange={(event) => setState({ ...state, activeHotelSlug: event.target.value })}>
            {hotelChoices.map((hotel) => (
              <option key={hotel.id} value={hotel.slug}>
                {hotel.name}
              </option>
            ))}
          </select>
        </div>
      )}
      {state.session?.type === "super" && state.session?.hotelId && (
        <button className="ghost full" onClick={returnToSuper}>
          <ShieldCheck size={17} /> Back to Super Admin
        </button>
      )}
      <button className="ghost full" onClick={() => {
        setState({ ...state, session: null, currentRole: "super" });
        navigate("/login");
      }}>
        <LogOut size={17} /> Logout
      </button>
    </aside>
  );
}

function Topbar({ state, setState, hotel }) {
  const title = ["super", "hotel-management"].includes(state.currentRole) && state.session?.type === "super" && !state.session?.hotelId
    ? "HotelQR"
    : hotel.name;
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Role based workspace</p>
        <h1>{title}</h1>
      </div>
      <div className="top-actions">
        <span className="session-pill"><User size={16} /> {state.session?.username}</span>
        <button className="icon-button" title="Search">
          <Search size={18} />
        </button>
        <button className="icon-button" title="Notifications">
          <Bell size={18} />
        </button>
        <button className="icon-button" title="Toggle theme" onClick={() => setState({ ...state, darkMode: !state.darkMode })}>
          {state.darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}

function SuperAdmin({ state, setState }) {
  const [salesFilter, setSalesFilter] = useState({ mode: "7", start: formatDateInput(new Date(Date.now() - 6 * 86400000)), end: formatDateInput(new Date()) });
  const totalOrders = state.orders.length;
  const activeHotels = state.hotels.filter((hotel) => hotel.active).length;
  return (
    <section className="page-grid">
      <Metric icon={Building2} label="Total hotels" value={state.hotels.length} />
      <Metric icon={Check} label="Active hotels" value={activeHotels} />
      <Metric icon={X} label="Inactive hotels" value={state.hotels.length - activeHotels} />
      <Metric icon={ShoppingBag} label="Total orders" value={totalOrders} />
      <AnalyticsPanel
        title="All Hotel Sales"
        state={state}
        filter={salesFilter}
        setFilter={setSalesFilter}
        currency={state.hotels[0]?.currency || "USD"}
      />
      <div className="panel">
        <PanelHeader icon={BarChart3} title="Hotel-wise Orders" />
        {state.hotels.map((hotel) => (
          <div className="bar-row" key={hotel.id}>
            <span>{hotel.name}</span>
            <div><i style={{ width: `${Math.max(8, state.orders.filter((o) => o.hotelId === hotel.id).length * 26)}px` }} /></div>
            <strong>{state.orders.filter((o) => o.hotelId === hotel.id).length}</strong>
          </div>
        ))}
      </div>
      <ActivityPanel activity={state.activity} />
    </section>
  );
}

function HotelManagement({ state, setState }) {
  const [expandedHotelId, setExpandedHotelId] = useState(state.hotels[0]?.id || "");
  const patchHotel = (hotelId, patch) => {
    setState({
      ...state,
      activeHotelSlug: state.hotels.find((hotel) => hotel.id === hotelId)?.slug === state.activeHotelSlug && patch.slug ? patch.slug : state.activeHotelSlug,
      hotels: state.hotels.map((hotel) => (hotel.id === hotelId ? { ...hotel, ...patch } : hotel))
    });
  };
  const updateSlug = (hotelId, slug) => {
    const cleanSlug = slug.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (!cleanSlug) return;
    const duplicate = state.hotels.some((hotel) => hotel.id !== hotelId && hotel.slug === cleanSlug);
    if (!duplicate) patchHotel(hotelId, { slug: cleanSlug });
  };
  const addHotel = () => {
    const next = state.hotels.length + 1;
    const id = `h${Date.now()}`;
    setState({
      ...state,
      hotels: [
        ...state.hotels,
        {
          id,
          name: `New Hotel ${next}`,
          slug: `new-hotel-${next}`,
          logo: "NH",
          address: "Set address",
          phone: "Set phone",
          currency: "USD",
          tax: 0.05,
          serviceCharge: 0.08,
          active: true,
          subscription: "Trial",
          credentials: { username: `hotel${next}admin`, password: "hotel123" },
          settings: { orderFlow: "reception", sound: true },
          tables: [{ id: "t1", number: 1, status: "Available" }],
          categories: [],
          menu: [],
          staff: []
        }
      ]
    });
    setExpandedHotelId(id);
  };
  return (
    <section className="hotel-management-page">
      <div className="panel hotel-management-panel">
        <PanelHeader icon={Hotel} title="Hotel Management" action={<button onClick={addHotel}><Plus size={17} /> Add hotel</button>} />
        <div className="table-list">
          {state.hotels.map((hotel) => {
            const count = state.orders.filter((order) => order.hotelId === hotel.id).length;
            return (
              <div className="hotel-management-item" key={hotel.id}>
                <div className="row hotel-management-row">
                  <button className="icon-button" title="Edit hotel info" onClick={() => setExpandedHotelId(expandedHotelId === hotel.id ? "" : hotel.id)}>
                    <ChevronDown className={expandedHotelId === hotel.id ? "rotated" : ""} size={17} />
                  </button>
                  <div className="logo">{hotel.logo}</div>
                  <div className="grow">
                    <strong>{hotel.name}</strong>
                    <small>/{hotel.slug} · {hotel.subscription} · {count} orders</small>
                  </div>
                  <button className={hotel.active ? "status on" : "status off"} onClick={() => toggleHotel(state, setState, hotel.id)}>
                    {hotel.active ? "Active" : "Disabled"}
                  </button>
                  <button className="ghost" onClick={() => setState({ ...state, currentRole: "hotel", activeHotelSlug: hotel.slug, session: { ...state.session, hotelId: hotel.id } })}>
                    <Eye size={17} /> Access
                  </button>
                  <button className="danger" disabled={state.hotels.length <= 1} onClick={() => deleteHotel(state, setState, hotel.id)}>
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
                {expandedHotelId === hotel.id && (
                  <div className="hotel-info-editor">
                    <label>Hotel name<input value={hotel.name} onChange={(event) => patchHotel(hotel.id, { name: event.target.value })} /></label>
                    <label>Hotel slug<input value={hotel.slug} onChange={(event) => updateSlug(hotel.id, event.target.value)} /></label>
                    <label>Logo text<input value={hotel.logo} maxLength={3} onChange={(event) => patchHotel(hotel.id, { logo: event.target.value.toUpperCase() })} /></label>
                    <label>Subscription<input value={hotel.subscription} onChange={(event) => patchHotel(hotel.id, { subscription: event.target.value })} /></label>
                    <label>Address<input value={hotel.address} onChange={(event) => patchHotel(hotel.id, { address: event.target.value })} /></label>
                    <label>Phone<input value={hotel.phone} onChange={(event) => patchHotel(hotel.id, { phone: event.target.value })} /></label>
                    <label>Currency<input value={hotel.currency} onChange={(event) => patchHotel(hotel.id, { currency: event.target.value.toUpperCase() })} /></label>
                    <label>Tax %<input type="number" value={hotel.tax * 100} onChange={(event) => patchHotel(hotel.id, { tax: Number(event.target.value) / 100 })} /></label>
                    <label>Service %<input type="number" value={hotel.serviceCharge * 100} onChange={(event) => patchHotel(hotel.id, { serviceCharge: Number(event.target.value) / 100 })} /></label>
                    <label>Username<input value={hotel.credentials.username} onChange={(event) => updateHotelCredentials(state, setState, hotel.id, { username: event.target.value })} /></label>
                    <label>Password<input value={hotel.credentials.password} onChange={(event) => updateHotelCredentials(state, setState, hotel.id, { password: event.target.value })} /></label>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HotelAdmin({ state, setState, hotel, navigate }) {
  const [qrCodes, setQrCodes] = useState({});
  const [staffForm, setStaffForm] = useState({ name: "", role: "Reception Staff" });
  const [salesFilter, setSalesFilter] = useState({ mode: "7", start: formatDateInput(new Date(Date.now() - 6 * 86400000)), end: formatDateInput(new Date()) });
  useEffect(() => {
    Promise.all(hotel.tables.map((table) => QRCode.toDataURL(`${location.origin}/${hotel.slug}/table/${table.number}`))).then((codes) => {
      setQrCodes(Object.fromEntries(hotel.tables.map((table, index) => [table.id, codes[index]])));
    });
  }, [hotel.slug, hotel.tables.length]);
  const addStaffMember = (event) => {
    event.preventDefault();
    if (!staffForm.name.trim()) return;
    setState({
      ...state,
      hotels: state.hotels.map((h) =>
        h.id === hotel.id
          ? { ...h, staff: [...h.staff, { id: `s${Date.now()}`, ...staffForm, active: true }] }
          : h
      ),
      activity: [`${hotel.name} added staff ${staffForm.name}`, ...state.activity]
    });
    setStaffForm({ name: "", role: "Reception Staff" });
  };
  return (
    <section className="admin-layout">
      <AnalyticsPanel
        title={`${hotel.name} Sales`}
        state={state}
        hotelId={hotel.id}
        filter={salesFilter}
        setFilter={setSalesFilter}
        currency={hotel.currency}
      />
      <div className="panel wide">
        <PanelHeader icon={QrCode} title="Tables & QR Codes" action={<button onClick={() => addTable(state, setState, hotel.id)}><Plus size={17} /> Table</button>} />
        <div className="qr-grid">
          {[...hotel.tables].sort((a, b) => a.number - b.number).map((table, index) => (
            <div className="qr-card" key={table.id}>
              <div className="qr-card-head">
                <span className="serial-pill">#{index + 1}</span>
                <button className="icon-button" title="Delete table" disabled={hotel.tables.length <= 1} onClick={() => removeTable(state, setState, hotel.id, table.id)}>
                  <Trash2 size={16} />
                </button>
              </div>
              {qrCodes[table.id] && <img src={qrCodes[table.id]} alt={`QR for table ${table.number}`} />}
              <label>Table number<input type="number" min="1" value={table.number} onChange={(event) => updateTableNumber(state, setState, hotel.id, table.id, Number(event.target.value))} /></label>
              <small>/{hotel.slug}/table/{table.number}</small>
              <div className="split-actions">
                <button className="ghost" onClick={() => navigate(`/${hotel.slug}/table/${table.number}`)}><Eye size={16} /> Open</button>
                <button className="ghost" onClick={() => printQr(hotel, table, qrCodes[table.id])}><Printer size={16} /> Print</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="panel">
        <PanelHeader icon={Users} title="Our Staff" />
        <form className="staff-form" onSubmit={addStaffMember}>
          <label>Name<input value={staffForm.name} onChange={(event) => setStaffForm({ ...staffForm, name: event.target.value })} placeholder="Staff name" /></label>
          <label>Role<select value={staffForm.role} onChange={(event) => setStaffForm({ ...staffForm, role: event.target.value })}><option>Reception Staff</option><option>Kitchen Staff</option><option>Manager</option></select></label>
          <button><Plus size={17} /> Add staff</button>
        </form>
        {hotel.staff.map((staff) => (
          <div className="row compact" key={staff.id}>
            <div>
              <strong>{staff.name}</strong>
              <small>{staff.role}</small>
            </div>
            <button className={staff.active ? "status on" : "status off"} onClick={() => toggleStaff(state, setState, hotel.id, staff.id)}>
              {staff.active ? "Active" : "Disabled"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function HotelProfile({ state, setState, hotel }) {
  const [passwordForm, setPasswordForm] = useState({ current: "", next: "", confirm: "" });
  const [passwordMessage, setPasswordMessage] = useState("");
  const patchHotel = (patch) => setState({ ...state, hotels: state.hotels.map((h) => (h.id === hotel.id ? { ...h, ...patch } : h)) });
  const changePassword = (event) => {
    event.preventDefault();
    if (passwordForm.current !== hotel.credentials.password) {
      setPasswordMessage("Current password does not match.");
      return;
    }
    if (passwordForm.next.length < 6) {
      setPasswordMessage("New password must be at least 6 characters.");
      return;
    }
    if (passwordForm.next !== passwordForm.confirm) {
      setPasswordMessage("New password and confirmation do not match.");
      return;
    }
    updateHotelCredentials(state, setState, hotel.id, { password: passwordForm.next });
    setPasswordForm({ current: "", next: "", confirm: "" });
    setPasswordMessage("Password updated.");
  };

  return (
    <section className="hotel-profile-page">
      <div className="profile-stack">
        <div className="panel">
          <PanelHeader icon={Hotel} title="Hotel Name" />
          <div className="login-form compact-form">
            <label>Hotel name<input value={hotel.name} onChange={(event) => patchHotel({ name: event.target.value })} /></label>
            <label>Logo text<input value={hotel.logo} maxLength={3} onChange={(event) => patchHotel({ logo: event.target.value.toUpperCase() })} /></label>
            <label>Address<input value={hotel.address} onChange={(event) => patchHotel({ address: event.target.value })} /></label>
            <label>Phone<input value={hotel.phone} onChange={(event) => patchHotel({ phone: event.target.value })} /></label>
          </div>
        </div>
        <div className="panel">
          <PanelHeader icon={KeyRound} title="Hotel Login" />
          <form className="login-form compact-form" onSubmit={changePassword}>
            <label>Username<input value={hotel.credentials.username} readOnly /></label>
            <label>Current password<input type="password" value={passwordForm.current} onChange={(event) => setPasswordForm({ ...passwordForm, current: event.target.value })} /></label>
            <label>New password<input type="password" value={passwordForm.next} onChange={(event) => setPasswordForm({ ...passwordForm, next: event.target.value })} /></label>
            <label>Confirm new password<input type="password" value={passwordForm.confirm} onChange={(event) => setPasswordForm({ ...passwordForm, confirm: event.target.value })} /></label>
            {passwordMessage && <p className={passwordMessage === "Password updated." ? "form-success" : "form-error"}>{passwordMessage}</p>}
            <button><Lock size={17} /> Change password</button>
          </form>
        </div>
      </div>
    </section>
  );
}

function CustomerMenu({ hotel, tableNumber, cart, setCart, cartOpen, setCartOpen, placeOrder }) {
  const [category, setCategory] = useState("all");
  const [note, setNote] = useState("");
  if (!hotel || !hotel.active) {
    return <div className="blocked"><h1>Menu unavailable</h1><p>This hotel is not active right now.</p></div>;
  }
  const visibleItems = hotel.menu.filter((item) => category === "all" || item.categoryId === category);
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + (item.price + item.addons.reduce((a, b) => a + b.price, 0)) * item.qty, 0);
  const submit = () => {
    if (!cart.length) return;
    placeOrder({ hotel, tableNumber, cart, note });
    setCart([]);
    setNote("");
    setCartOpen(false);
    alert("Order placed. The team has received it.");
  };
  return (
    <div className="customer-page">
      <header className="customer-hero">
        <div className="logo big">{hotel.logo}</div>
        <div>
          <p className="eyebrow">Table {tableNumber}</p>
          <h1>{hotel.name}</h1>
          <small>{hotel.address}</small>
        </div>
      </header>
      <div className="category-tabs">
        <button className={category === "all" ? "active" : ""} onClick={() => setCategory("all")}>All</button>
        {hotel.categories.map((cat) => <button key={cat.id} className={category === cat.id ? "active" : ""} onClick={() => setCategory(cat.id)}>{cat.name}</button>)}
      </div>
      <section className="food-list">
        {visibleItems.map((item) => (
          <article className={`food-card ${!item.available ? "muted" : ""}`} key={item.id}>
            <img src={item.image} alt="" />
            <div>
              <strong>{item.name}</strong>
              <p>{item.description}</p>
              <span>{money(item.price, hotel.currency)}</span>
              {!item.available && <small>Currently unavailable</small>}
            </div>
            <button className="icon-button add" disabled={!item.available} onClick={() => addToCart(cart, setCart, item)}>
              <Plus size={20} />
            </button>
          </article>
        ))}
      </section>
      <div className={`sticky-cart ${cartOpen ? "open" : ""}`}>
        <button className="cart-summary" onClick={() => setCartOpen(!cartOpen)}>
          <ShoppingBag size={20} />
          <span>{totalItems} items</span>
          <strong>{money(total, hotel.currency)}</strong>
          <ArrowUp className={cartOpen ? "rotated" : ""} size={20} />
        </button>
        {cartOpen && (
          <div className="cart-detail">
            {cart.map((item) => (
              <div className="cart-line" key={item.key}>
                <div className="grow">
                  <strong>{item.name}</strong>
                  <small>{item.variant} · {item.addons.map((a) => a.name).join(", ") || "No add-ons"}</small>
                  <input placeholder="Item note" value={item.note} onChange={(e) => setCart(cart.map((line) => line.key === item.key ? { ...line, note: e.target.value } : line))} />
                </div>
                <Quantity qty={item.qty} dec={() => changeQty(cart, setCart, item.key, -1)} inc={() => changeQty(cart, setCart, item.key, 1)} />
                <button className="icon-button" onClick={() => setCart(cart.filter((line) => line.key !== item.key))}><Trash2 size={17} /></button>
              </div>
            ))}
            <textarea placeholder="Order note" value={note} onChange={(e) => setNote(e.target.value)} />
            <button className="place-order" onClick={submit}>Place Order</button>
          </div>
        )}
      </div>
    </div>
  );
}

function Reception({ state, setState, hotel, selectedTable, setSelectedTable }) {
  const orders = state.orders.filter((order) => order.hotelId === hotel.id && order.status !== "Paid / Closed");
  const tableOrders = orders.filter((order) => order.tableNumber === selectedTable);
  const [discount, setDiscount] = useState(0);
  const totals = totalsForOrders(hotel, tableOrders, discount);
  useEffect(() => {
    const latestOrder = [...orders].sort((a, b) => b.createdAt - a.createdAt)[0];
    if (latestOrder && selectedTable !== latestOrder.tableNumber) {
      setSelectedTable(latestOrder.tableNumber);
    }
  }, [hotel.id, orders.length]);
  return (
    <section className="reception-layout">
      <div className="panel table-map">
        <PanelHeader icon={Table2} title="Tables" />
        <div className="tables-grid">
          {hotel.tables.map((table) => (
            <button key={table.id} className={`table-tile ${statusClass(table.status)} ${selectedTable === table.number ? "selected" : ""}`} onClick={() => setSelectedTable(table.number)}>
              <strong>{table.number}</strong>
              <span>{table.status}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="panel order-board">
        <PanelHeader icon={ReceiptText} title={`Table ${selectedTable} Orders`} />
        {tableOrders.length === 0 && <p className="empty">No unpaid orders for this table.</p>}
        {tableOrders.map((order) => (
          <OrderCard key={order.id} hotel={hotel} order={order} actions={
            <>
              {order.approval === "Pending" && <button onClick={() => updateOrder(state, setState, order.id, { approval: "Accepted", status: "New Order" })}><Check size={17} /> Accept</button>}
              {order.approval === "Pending" && <button className="danger" onClick={() => updateOrder(state, setState, order.id, { approval: "Rejected", status: "Rejected" })}><X size={17} /> Reject</button>}
              <button onClick={() => updateOrder(state, setState, order.id, { status: "Preparing" })}>Preparing</button>
              <button onClick={() => updateOrder(state, setState, order.id, { status: "Served" })}>Served</button>
              <button onClick={() => updateOrder(state, setState, order.id, { status: "Waiting for Payment" })}>Payment</button>
            </>
          } />
        ))}
      </div>
      <div className="panel bill-panel">
        <PanelHeader icon={CircleDollarSign} title="Merged Bill" />
        <label>Discount<input type="number" value={discount} onChange={(e) => setDiscount(Number(e.target.value))} /></label>
        <BillRows hotel={hotel} totals={totals} />
        <div className="payment-buttons">
          {["Cash", "Card", "Online", "Split"].map((method) => (
            <button key={method} onClick={() => closeBill(state, setState, hotel, selectedTable, tableOrders, method, discount)}>
              <CreditCard size={17} /> {method}
            </button>
          ))}
        </div>
        <button className="print-main" onClick={() => printBill(hotel, selectedTable, tableOrders, totals)}><Printer size={18} /> Print final bill</button>
      </div>
    </section>
  );
}

function Kitchen({ state, setState, hotel }) {
  const orders = state.orders.filter((order) => order.hotelId === hotel.id && ["New Order", "Preparing"].includes(order.status) && order.approval !== "Rejected");
  return (
    <section className="kitchen-grid">
      <div className="panel wide">
        <PanelHeader icon={ChefHat} title="Live Kitchen Orders" action={<span className="live-dot">Live</span>} />
        <div className="ticket-grid">
          {orders.map((order) => (
            <div className="ticket" key={order.id}>
              <div className="ticket-head">
                <strong>#{order.number}</strong>
                <span>Table {order.tableNumber}</span>
              </div>
              <small><Clock3 size={14} /> {new Date(order.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</small>
              {order.items.map((item, index) => (
                <div className="kitchen-item" key={`${order.id}-${index}`}>
                  <strong>{item.qty}x {item.name}</strong>
                  <small>{item.variant} · {item.addons.map((addon) => addon.name).join(", ") || "No add-ons"}</small>
                  {item.note && <em>{item.note}</em>}
                </div>
              ))}
              {order.notes && <p className="note">{order.notes}</p>}
              <div className="split-actions">
                <button onClick={() => updateOrder(state, setState, order.id, { status: "Preparing" })}>Preparing</button>
                <button onClick={() => updateOrder(state, setState, order.id, { status: "Ready" })}>Ready</button>
                <button className="ghost" onClick={() => printKitchenTicket(hotel, order)}><Printer size={16} /> Ticket</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MenuManager({ state, setState, hotel }) {
  const sortedCategories = [...hotel.categories].sort((a, b) => a.sort - b.sort);
  const [selectedCategoryId, setSelectedCategoryId] = useState(sortedCategories[0]?.id || "");
  const [expandedItemId, setExpandedItemId] = useState("");
  const selectedCategory = hotel.categories.find((category) => category.id === selectedCategoryId) || sortedCategories[0];
  const categoryItems = hotel.menu.filter((item) => item.categoryId === selectedCategory?.id);

  useEffect(() => {
    if (!selectedCategoryId && sortedCategories[0]) setSelectedCategoryId(sortedCategories[0].id);
    if (selectedCategoryId && !hotel.categories.some((category) => category.id === selectedCategoryId)) {
      setSelectedCategoryId(sortedCategories[0]?.id || "");
    }
  }, [hotel.categories.length, selectedCategoryId, sortedCategories]);

  useEffect(() => {
    setExpandedItemId("");
  }, [selectedCategoryId]);

  const addCategory = () => {
    const next = hotel.categories.length + 1;
    const id = `c${Date.now()}`;
    setState({
      ...state,
      hotels: state.hotels.map((h) =>
        h.id === hotel.id
          ? { ...h, categories: [...h.categories, { id, name: `Category ${next}`, sort: next }] }
          : h
      )
    });
    setSelectedCategoryId(id);
  };

  return (
    <section className="menu-manager">
      <aside className="panel category-sidebar">
        <PanelHeader icon={Utensils} title="Categories" action={<button onClick={addCategory}><Plus size={17} /> Category</button>} />
        <div className="category-list">
          {sortedCategories.map((category) => {
            const itemCount = hotel.menu.filter((item) => item.categoryId === category.id).length;
            return (
              <button key={category.id} className={selectedCategory?.id === category.id ? "active" : ""} onClick={() => setSelectedCategoryId(category.id)}>
                <span>{category.name}</span>
                <small>{itemCount} items</small>
              </button>
            );
          })}
        </div>
      </aside>
      <div className="panel menu-editor">
        {selectedCategory ? (
          <>
            <PanelHeader
              icon={Settings}
              title={`${selectedCategory.name} Menu`}
              action={<button onClick={() => addMenuItem(state, setState, hotel.id, selectedCategory.id)}><Plus size={17} /> Item</button>}
            />
            <div className="category-edit-row">
              <label>Category name<input value={selectedCategory.name} onChange={(event) => updateCategory(state, setState, hotel.id, selectedCategory.id, { name: event.target.value })} /></label>
              <label>Sort order<input type="number" value={selectedCategory.sort} onChange={(event) => updateCategory(state, setState, hotel.id, selectedCategory.id, { sort: Number(event.target.value) })} /></label>
            </div>
            <div className="menu-edit-list">
              {categoryItems.length === 0 && <p className="empty">No items in this category yet.</p>}
              {categoryItems.map((item) => (
                <article className={`menu-edit-card ${expandedItemId === item.id ? "open" : ""}`} key={item.id}>
                  <div className="menu-edit-summary">
                    <button className="icon-button" title="Expand item details" onClick={() => setExpandedItemId(expandedItemId === item.id ? "" : item.id)}>
                      <ChevronDown className={expandedItemId === item.id ? "rotated" : ""} size={17} />
                    </button>
                    <img src={item.image} alt="" />
                    <div className="grow">
                      <strong>{item.name}</strong>
                      <small>{money(item.price, hotel.currency)} · {item.available ? "Available" : "Unavailable"}</small>
                    </div>
                    <div className="split-actions">
                      <button className={item.available ? "status on" : "status off"} onClick={() => toggleItem(state, setState, hotel.id, item.id)}>
                        {item.available ? "Available" : "Unavailable"}
                      </button>
                      <button className="ghost" onClick={() => duplicateMenuItem(state, setState, hotel.id, item.id)}><Plus size={16} /> Duplicate</button>
                      <button className="danger" onClick={() => removeMenuItem(state, setState, hotel.id, item.id)}><Trash2 size={16} /> Delete</button>
                    </div>
                  </div>
                  {expandedItemId === item.id && (
                    <div className="menu-edit-fields">
                      <label>Name<input value={item.name} onChange={(event) => updateMenuItem(state, setState, hotel.id, item.id, { name: event.target.value })} /></label>
                      <label>Price<input type="number" step="0.01" value={item.price} onChange={(event) => updateMenuItem(state, setState, hotel.id, item.id, { price: Number(event.target.value) })} /></label>
                      <label>Description<textarea value={item.description} onChange={(event) => updateMenuItem(state, setState, hotel.id, item.id, { description: event.target.value })} /></label>
                      <label>Image path<input value={item.image} onChange={(event) => updateMenuItem(state, setState, hotel.id, item.id, { image: event.target.value })} /></label>
                      <label>Category<select value={item.categoryId} onChange={(event) => updateMenuItem(state, setState, hotel.id, item.id, { categoryId: event.target.value })}>{sortedCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </>
        ) : (
          <div className="empty-state">
            <h2>No categories yet</h2>
            <p className="empty">Create a category to start editing this hotel menu.</p>
            <button onClick={addCategory}><Plus size={17} /> Add category</button>
          </div>
        )}
      </div>
    </section>
  );
}

function Metric({ icon: Icon, label, value }) {
  return <div className="metric"><Icon size={21} /><span>{label}</span><strong>{value}</strong></div>;
}

function PanelHeader({ icon: Icon, title, action }) {
  return <div className="panel-header"><h2><Icon size={19} /> {title}</h2>{action}</div>;
}

function ActivityPanel({ activity }) {
  return <div className="panel"><PanelHeader icon={FileText} title="Activity Log" />{activity.map((entry) => <p className="activity" key={entry}>{entry}</p>)}</div>;
}

function AnalyticsPanel({ title, state, filter, setFilter, currency, hotelId = null }) {
  const analytics = buildSalesAnalytics(state, filter, hotelId);
  const maxSale = Math.max(...analytics.buckets.map((bucket) => bucket.sales), 1);
  const presets = [
    ["1", "Day"],
    ["2", "2 days"],
    ["3", "3 days"],
    ["7", "Week"],
    ["14", "2 weeks"],
    ["21", "3 weeks"],
    ["30", "Month"],
    ["90", "90 days"],
    ["365", "Year"]
  ];
  const setPreset = (mode) => {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - Number(mode) + 1);
    setFilter({ mode, start: formatDateInput(start), end: formatDateInput(end) });
  };
  const setCustomDate = (patch) => setFilter({ ...filter, mode: "custom", ...patch });
  return (
    <div className="panel analytics-panel wide">
      <PanelHeader icon={BarChart3} title={title} />
      <div className="analytics-controls">
        {presets.map(([mode, label]) => (
          <button key={mode} className={filter.mode === mode ? "active" : ""} onClick={() => setPreset(mode)}>{label}</button>
        ))}
        <label>From<input type="date" value={filter.start} max={filter.end} onChange={(event) => setCustomDate({ start: event.target.value })} /></label>
        <label>To<input type="date" value={filter.end} min={filter.start} max={formatDateInput(new Date())} onChange={(event) => setCustomDate({ end: event.target.value })} /></label>
      </div>
      <div className="analytics-metrics">
        <Metric icon={CircleDollarSign} label="Total sale" value={money(analytics.totalSales, currency)} />
        <Metric icon={ShoppingBag} label="Paid orders" value={analytics.totalOrders} />
        <Metric icon={ReceiptText} label="Average sale" value={money(analytics.averageSale, currency)} />
      </div>
      <div className="sales-chart">
        {analytics.buckets.map((bucket) => (
          <div className="sales-bar" key={bucket.key}>
            <div className="sales-track">
              <i style={{ height: `${Math.max(4, (bucket.sales / maxSale) * 100)}%` }} />
            </div>
            <small>{bucket.label}</small>
            <strong>{bucket.sales ? money(bucket.sales, currency) : "-"}</strong>
          </div>
        ))}
      </div>
      {filter.mode === "custom" && daysBetween(filter.start, filter.end) + 1 > 90 && (
        <p className="form-error">Custom date filter is capped to 90 days. Use Year for yearly reporting.</p>
      )}
    </div>
  );
}

function OrderCard({ hotel, order, actions }) {
  return (
    <article className="order-card">
      <div className="order-head"><strong>Order #{order.number}</strong><span className={statusClass(order.status)}>{order.status}</span></div>
      {order.items.map((item, index) => <p key={index}>{item.qty}x {item.name} <small>{item.variant}</small></p>)}
      <strong>{money(orderSubtotal(order), hotel.currency)}</strong>
      <div className="split-actions">{actions}</div>
    </article>
  );
}

function BillRows({ hotel, totals }) {
  return <div className="bill-rows">
    <p><span>Subtotal</span><strong>{money(totals.subtotal, hotel.currency)}</strong></p>
    <p><span>Tax</span><strong>{money(totals.tax, hotel.currency)}</strong></p>
    <p><span>Service</span><strong>{money(totals.service, hotel.currency)}</strong></p>
    <p><span>Discount</span><strong>-{money(totals.discount, hotel.currency)}</strong></p>
    <p className="total"><span>Total</span><strong>{money(totals.total, hotel.currency)}</strong></p>
  </div>;
}

function Quantity({ qty, dec, inc }) {
  return <div className="qty"><button onClick={dec}><Minus size={15} /></button><strong>{qty}</strong><button onClick={inc}><Plus size={15} /></button></div>;
}

function addToCart(cart, setCart, item) {
  const variant = item.variants[0];
  const addons = item.addons.slice(0, 1).filter((addon) => addon.price <= 1);
  const key = `${item.id}-${variant.name}-${addons.map((a) => a.name).join("|")}`;
  const existing = cart.find((line) => line.key === key);
  if (existing) changeQty(cart, setCart, key, 1);
  else setCart([...cart, { key, itemId: item.id, name: item.name, variant: variant.name, price: variant.price, addons, qty: 1, note: "" }]);
}

function changeQty(cart, setCart, key, delta) {
  setCart(cart.map((line) => line.key === key ? { ...line, qty: line.qty + delta } : line).filter((line) => line.qty > 0));
}

export default App;
