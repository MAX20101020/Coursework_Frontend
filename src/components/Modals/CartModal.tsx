import type { CartItem } from "../../types";

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  total: number;
  formatMoney: (v: number) => string;
  changeQty: (id: number, nextQty: number) => void;
  onPlaceOrder: () => void;
}

export const CartModal = ({ 
  isOpen, onClose, cart, total, formatMoney, changeQty, onPlaceOrder 
}: CartModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="modal-container">
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-window cart-modal" role="dialog" aria-modal="true">
        <div className="modal-header">
          <h3>Мій кошик</h3>
        </div>

        <div className="modal-body">
          {cart.length === 0 ? (
            <p className="muted">Кошик порожній.</p>
          ) : (
            cart.map((item) => (
              <div className="cart-row" key={item.id}>
                <div>
                  <div className="cart-title">{item.name}</div>
                  <div className="cart-sub">
                    <div>Ціна: {formatMoney(item.price)}</div>
                    <div style={{ marginTop: '4px', fontWeight: 'bold' }}>
                      Сума: {formatMoney(item.price * item.qty)}
                    </div>
                  </div>
                </div>

                <div className="qty-controls">
                  <button className="qty-btn" onClick={() => changeQty(item.id, item.qty - 1)}>−</button>
                  <input
                    className="qty-input"
                    type="number"
                    value={item.qty}
                    readOnly
                  />
                  <button className="qty-btn" onClick={() => changeQty(item.id, item.qty + 1)}>+</button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="modal-footer">
          <div className="total">Разом: {formatMoney(total)}</div>
          <button 
            className="primary-btn" 
            onClick={onPlaceOrder} 
            disabled={cart.length === 0}
          >
            Замовити
          </button>
        </div>
      </div>
    </div>
  );
};