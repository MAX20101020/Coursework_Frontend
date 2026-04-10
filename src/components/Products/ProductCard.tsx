import type { Product } from "../../types";

interface ProductCardProps {
  product: Product;
  isAdmin: boolean;
  onAddToCart: (p: Product) => void;
  formatMoney: (v: number) => string;
  onProductClick: (p: Product) => void;
}

export const ProductCard = ({ product, isAdmin, onAddToCart, formatMoney, onProductClick }: ProductCardProps) => {
  const disabled = product.quantity <= 0;
  const productType = String(product.type || "phone").toLowerCase();
  
  return (
    <div className={`product-card ${isAdmin ? (product.isAvailable ? "available" : "unavailable") : ""}`} onClick={() => onProductClick(product)}>
      <img
        className="product-img"
        src={`/Pictures/${productType}.png`}
        alt={product.name}
        onError={(e) => {
          (e.target as HTMLImageElement).src = "/Pictures/phone.png";
        }}
      />

      <div className="product-body">
        <div className="product-name">{product.name}</div>
        {isAdmin && <div className="product-id">ID: {product.id}</div>}

        <div className="product-meta">
          <div className="product-price">{formatMoney(product.price)}</div>
          <div className="product-qty">
            {product.quantity > 0 ? `На складі: ${product.quantity}` : "Немає в наявності"}
          </div>
        </div>

        {isAdmin && (
          <div className="muted" style={{ fontSize: 13 }}>
            Статус: <b>{product.isAvailable ? "Доступний" : "Прихований"}</b>
          </div>
        )}
      </div>

      {!isAdmin && (
        <div className="product-actions">
          <button
            className={`buy-btn ${disabled ? "disabled" : ""}`}
            disabled={disabled}
            onClick={() => onAddToCart(product)}
          >
            {disabled ? "Немає в наявності" : "Купити"}
          </button>
        </div>
      )}
    </div>
  );
};