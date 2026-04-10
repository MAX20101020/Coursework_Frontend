import React from "react";
import type { Product } from "../../types";

interface ProductDetailPanelProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (p: Product) => void;
  formatMoney: (val: number) => string;
  isAdmin: boolean;
}

export const ProductDetailPanel: React.FC<ProductDetailPanelProps> = ({
  product,
  onClose,
  onAddToCart,
  formatMoney,
  isAdmin,
}) => {
  if (!product) return null;

  return (
    <div className="modal-container">
      <div className="modal-backdrop" onClick={onClose} />
      
      <div className="modal-window product-detail-modal">
        <div className="modal-body detail-modal-layout">
          <div className="detail-text-col">
            <div className="detail-header-row">
              <h2 className="detail-title">{product.name}</h2>
              <span className="detail-type-badge">{product.type}</span>
            </div>
  
            <div className="detail-description">
              <h3>Про товар</h3>
            </div>
            
            <p className={`detail-stock ${product.quantity > 0 ? "in-stock" : "out-of-stock"}`}>
              {product.quantity > 0 ? `В наявності: ${product.quantity} шт.` : "Товар закінчився"}
            </p>
          </div>
          <div className="detail-image-action-col">
            <div className="detail-image-container-new">
              <img
                src={`/Pictures/${product.type}_large.png`} 
                alt={product.name}
                className="large-product-img"
                onError={(e) => { 
                  (e.target as HTMLImageElement).src = `/Pictures/${product.type.toLowerCase()}.png`; 
                }}
              />
            </div>
  
            <div className="detail-action-block">
              <p className="detail-price-large">{formatMoney(product.price)}</p>
              
              {!isAdmin ? (
                <button
                  className="primary-btn full-width"
                  onClick={() => onAddToCart(product)} 
                  disabled={product.quantity <= 0}
                >
                  {product.quantity > 0 ? "Додати у кошик" : "Немає в наявності"}
                </button>
              ) : (
                <button className="primary-btn full-width" onClick={onClose}>
                  Закрити
                </button>
              )}
            </div>
          </div>
  
        </div>
      </div>
    </div>
  );
};