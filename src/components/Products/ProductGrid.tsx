import type { Product } from "../../types";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  loading: boolean;
  error: string;
  search: string;
  isAdmin: boolean;
  formatMoney: (v: number) => string;
  onProductClick: (p: Product) => void;
  onAddToCart: (p: Product) => void;
}

export const ProductGrid = ({
  products,
  loading,
  error,
  search,
  isAdmin,
  formatMoney,
  onProductClick,
  onAddToCart
}: ProductGridProps) => {
  
  if (loading) {
    return (
      <div className="card">
        <h2>Завантаження…</h2>
        <p className="muted">Отримуємо товари з сервера</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <h2>Помилка завантаження</h2>
        <p className="muted">{error}</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="card">
        <h2>Нічого не знайдено</h2>
        <p className="muted">
          {search ? `За запитом "${search}" нічого не знайшлося.` : "Наразі немає доступних позицій."}
        </p>
      </div>
    );
  }

  return (
    <div className="products-grid">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          isAdmin={isAdmin}
          formatMoney={formatMoney}
          onAddToCart={onAddToCart}
          onProductClick={onProductClick}
        />
      ))}
    </div>
  );
};