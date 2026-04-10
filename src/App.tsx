import { useEffect, useState } from "react";
import "./App.css";
import { useAuth } from "./hooks/useAuth";
import { useProducts } from "./hooks/useProducts";
import { useAdmin } from "./hooks/useAdmin";
import { useCart } from "./hooks/useCart";
import { useOrders } from "./hooks/useOrders";
import { Header } from "./components/Layout/Header";
import { AdminDrawer } from "./components/Layout/AdminDrawer";
import { ProductGrid } from "./components/Products/ProductGrid";
import { SearchBar } from "./components/Products/SearchBar";
import { Pagination } from "./components/Products/Pagination";
import { CartModal } from "./components/Modals/CartModal";
import { FilterModal } from "./components/Modals/FilterModal";
import { OrderHistoryModal } from "./components/Modals/OrderHistoryModal";
import { OrderDetailModal } from "./components/Modals/OrderDetailModal";
import { AdminActionModal } from "./components/Modals/AdminActionModal";
import { LoginForm } from "./components/Auth/LoginForm";
import { RegisterForm } from "./components/Auth/RegisterForm";
import { ProductDetailPanel } from "./components/Products/ProductDetailPanel";
import { apiPost } from "./api/api";
import type {ViewMode, Product } from "./types";

function formatMoney(value: number) {
  return value.toLocaleString("uk-UA", {
    style: "currency",
    currency: "UAH",
  });
}

function App() {
  const [view, setView] = useState<ViewMode>("home");
  const [search, setSearch] = useState("");
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [adminDrawerOpen, setAdminDrawerOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminView, setAdminView] = useState<string>("menu");
  const { auth, isAdmin, isClient, login, register, logout } = useAuth();
  const { cart, total, addToCart, changeQty, clearCart } = useCart();
  const [loginError, setLoginError] = useState("");
  const [registerError, setRegisterError] = useState("");
  const { products, loading, error, page, totalPages, fetchProducts } = useProducts(isAdmin);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { adminLoading, adminError, customers, allOrders, loadCustomers, loadOrders, ...adminMethods } = useAdmin();
  const [createProductForm, setCreateProductForm] = useState({ name: "", quantity: "", price: "", isAvailable: true, type: "phone", info: "" });
  const [updNameForm, setUpdNameForm] = useState({ id: "", name: "" });
  const [updQtyForm, setUpdQtyForm] = useState({ id: "", quantity: "" });
  const [updAvailForm, setUpdAvailForm] = useState({ id: "", isAvailable: true });
  const [updPriceForm, setUpdPriceForm] = useState({ id: "", price: "" });
  const [updInfoForm, setUpdInfoForm] = useState({ id: "", info: "" });
  const [delProductForm, setDelProductForm] = useState({ id: "" });
  const [deliverOrderForm, setDeliverOrderForm] = useState({ id: "" });

  
  const [filters, setFilters] = useState({
    types: [] as string[],
    minPrice: "",
    maxPrice: "",
    sortOrder: "asc",
    availability: "all",
  });

  const isFiltered = filters.types.length > 0 || filters.minPrice !== "" || filters.maxPrice !== "" || filters.sortOrder !== "asc" || filters.availability !== "all";
  const adminForms = {
    create: createProductForm,
    updName: updNameForm,
    updQty: updQtyForm,
    updAvail: updAvailForm,
    updPrice: updPriceForm,
    updInfo: updInfoForm,
    delProduct: delProductForm,
    deliverOrder: deliverOrderForm
  };

  const adminSetters = {
    setCreate: setCreateProductForm,
    setUpdName: setUpdNameForm,
    setUpdQty: setUpdQtyForm,
    setUpdAvail: setUpdAvailForm,
    setUpdPrice: setUpdPriceForm,
    setUpdInfo: setUpdInfoForm,
    setDelProduct: setDelProductForm,
    setDeliverOrder: setDeliverOrderForm
  };

  const { 
  orders, 
  selectedOrder, 
  loading: ordersLoading, 
  error: ordersError, 
  loadMyOrders, 
  loadOrderDetails, 
  deleteOrder,
  setSelectedOrder 
} = useOrders();

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (view === "products" && auth.token) {
        fetchProducts(search, filters, page);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [search, filters, view, page]);

  useEffect(() => {
    if (historyOpen && isClient && auth.token) {
      loadMyOrders();
    }
  }, [historyOpen, isClient, auth.token]);

  useEffect(() => {
    if (view === "home" && !auth.token) {
      fetchProducts("", filters, 1);
    }
  }, []);

  const handleAdminConfirm = async () => {
    try {
      if (adminView === "createProduct") await adminMethods.createProduct(createProductForm);
      if (adminView === "updName") await adminMethods.updateName(Number(updNameForm.id), updNameForm.name);
      if (adminView === "updPrice") await adminMethods.updatePrice(Number(updPriceForm.id), Number(updPriceForm.price));
      if (adminView === "delProduct") await adminMethods.deleteProduct(Number(delProductForm.id));
      if (adminView === "updQty") await adminMethods.updateQty(Number(updQtyForm.id), Number(updQtyForm.quantity));
      if (adminView === "updAvail") await adminMethods.updateAvail(Number(updAvailForm.id), updAvailForm.isAvailable);
      if (adminView === "updInfo") await adminMethods.updateInfo(Number(updInfoForm.id), updInfoForm.info);
      if (adminView === "deliverOrder") await adminMethods.deliverOrder(Number(deliverOrderForm.id));
      
      setAdminModalOpen(false);
      if (adminView === "deliverOrder") {
        loadOrders();
      } else {
        fetchProducts(search, filters, page);
      }
    } 
    catch (e) {
      console.error("Admin action failed", e);
    }
  };

  const placeOrder = async () => {
    if (cart.length === 0) return;
  
    try {
      await apiPost(
        "Customer/orders",
        {
          Items: cart.map((it) => ({
            ProductId: Number(it.id),
            Quantity: Number(it.qty),
          })),
        },
        true
      );

      clearCart();
      setOrdersOpen(false);
      fetchProducts(search, filters, page);
      alert("Замовлення успішно оформлено!");
      setView("home"); 
    }
    catch (e: any) {
      alert(e?.details?.Message || e?.message || "Не вдалося оформити замовлення");
    }
  };

  return (
    <>
      <Header auth={auth} setView={setView} onLogout={logout} />

      <main className="container">
        {(view === "home" || view === "products") && (
          <div className="container">
            <div className="search-filter-row" style={{ display: 'flex', gap: '10px', margin: '20px 0' }}>
              <SearchBar 
                search={search} 
                setSearch={(val) => {
                  setSearch(val);
                  fetchProducts(val, filters, 1);
                }} 
                onOpenFilters={() => setIsFilterModalOpen(true)}
                isFiltered={isFiltered} 
                onReset={() => { 
                  setFilters({types:[], minPrice:"", maxPrice:"", sortOrder:"asc", availability:"all"}); 
                  setSearch("");
                  fetchProducts("", {types:[], minPrice:"", maxPrice:"", sortOrder:"asc", availability:"all"}, 1); 
                }}
              />
            </div>
            <div className="main-content-layout">
              <div className="products-side">
                <ProductGrid 
                  products={products}
                  loading={loading}
                  error={error}
                  search={search}
                  isAdmin={isAdmin}
                  formatMoney={formatMoney}
                  onProductClick={(p: Product) => setSelectedProduct(p)}
                  onAddToCart={(p: Product) => {
                    if (!auth.token) {
                      alert("Будь ласка, увійдіть або зареєструйтесь!");
                      setView("register");
                    } else {
                      addToCart(p);
                    }
                  }}
                />

                <Pagination 
                  currentPage={page}
                  totalPages={totalPages}
                  onPageChange={(nextPage) => {
                    fetchProducts(search, filters, nextPage);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </div>

              {selectedProduct && (
                <ProductDetailPanel 
                  product={selectedProduct}
                  onClose={() => setSelectedProduct(null)}
                  onAddToCart={(p: Product) => {
                    addToCart(p);
                    setSelectedProduct(null);
                  }}
                  formatMoney={formatMoney}
                  isAdmin={isAdmin}
                />
              )}
            </div>

            <FilterModal
              isOpen={isFilterModalOpen}
              onClose={() => setIsFilterModalOpen(false)}
              filters={filters}
              setFilters={setFilters}
              isAdmin={isAdmin}
              onApply={() => { 
                setIsFilterModalOpen(false); 
                fetchProducts(search, filters, 1); 
              }}
            />
          </div>
        )}

        {view === "login" && (
          <LoginForm 
            error={loginError} 
            onLogin={async (u, p) => {
              try {
                await login(u, p);
                setView("home");
              } 
              catch (e: any) {
                setLoginError(e.message);
              }
            }} 
          />
        )}

        {view === "register" && (
          <RegisterForm 
            error={registerError} 
            onRegister={async (email, pass) => {
              try {
                await register(email, pass);
                setView("login");
              } 
              catch (e: any) {
                setRegisterError(e.message);
              }
            }} 
          />
        )}

        <button 
          className="bottom-btn" 
          onClick={() => {
            setView("products");
            fetchProducts("", filters, 1); 
          }}>Дивитись товари </button>
      </main>

      <CartModal 
        isOpen={ordersOpen} onClose={() => setOrdersOpen(false)} 
        cart={cart} total={total} formatMoney={formatMoney} 
        changeQty={changeQty} onPlaceOrder={placeOrder} 
      />

      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        filters={filters}
        setFilters={setFilters}
        isAdmin={isAdmin}
        onApply={() => { 
          setIsFilterModalOpen(false); 
          fetchProducts(search, filters, 1); 
        }}
      />

      <OrderHistoryModal 
        isOpen={historyOpen} 
        onClose={() => setHistoryOpen(false)}
        orders={orders} 
        loading={ordersLoading} 
        error={ordersError}
        formatMoney={formatMoney} 
        onSelectOrder={loadOrderDetails}
        onDeleteOrder={(id) => deleteOrder(id, () => fetchProducts(search, filters, page))} 
      />

      <OrderDetailModal 
        order={selectedOrder} 
        onClose={() => setSelectedOrder(null)} 
        formatMoney={formatMoney} 
      />

      <AdminActionModal 
        isOpen={adminModalOpen} onClose={() => setAdminModalOpen(false)}
        view={adminView} loading={adminLoading} error={adminError}
        customers={customers} allOrders={allOrders}
        forms={adminForms} setForms={adminSetters}
        onConfirm={handleAdminConfirm} formatMoney={formatMoney}
      />

      {isAdmin && (
        <>
          <button className="admin-fab" onClick={() => setAdminDrawerOpen(true)}>
            <img src="/Pictures/options.png" alt="admin" />
          </button>
          <AdminDrawer 
            isOpen={adminDrawerOpen} 
            onClose={() => setAdminDrawerOpen(false)}
            onAction={(v, fn) => { 
              setAdminDrawerOpen(false);
              if (v === "menu") {
                setView("products");
              }
              else {
                setAdminView(v); 
                setAdminModalOpen(true); 
              }
              if(fn) fn(); 
            }}
            loadCustomers={loadCustomers} 
            loadOrders={loadOrders}
          />
        </>
      )}

      {isClient && (
        <>
          <button className="fab fab-secondary" onClick={() => setHistoryOpen(true)}>
            <img src="/Pictures/myOrders-btn.png" alt="orders" />
          </button>
          <button className="fab" onClick={() => setOrdersOpen(true)}>
            <img src="/Pictures/order-btn.png" alt="cart" />
            {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
          </button>
        </>
      )}
    </>
  );
}

export default App