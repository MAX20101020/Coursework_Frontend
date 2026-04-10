import type { Order } from "../../types";

interface OrderDetailModalProps {
  order: Order | null;
  onClose: () => void;
  formatMoney: (v: number) => string;
}

export const OrderDetailModal = ({ order, onClose, formatMoney }: OrderDetailModalProps) => {
  if (!order) return null;

  return (
    <div className="modal-container">
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-window order-detail-modal">
        <div className="modal-header">
          <h3>Деталі замовлення #{order.id}</h3>
        </div>
        <div className="modal-body">
          <div className="order-info-header">
            <p>Дата: <b>{new Date(order.createdAt).toLocaleString()}</b></p>
            <p>Статус: <b>{order.isDelivered ? "✅ Доставлено" : "⏳ В обробці"}</b></p>
          </div>
          <div className="drawer-sep"></div>
          <div className="order-items-list">
            {order.items?.map((item, idx) => (
              <div key={idx} className="cart-row">
                <div>
                  <div className="cart-title">{item.productName}</div>
                  <div className="cart-sub">
                    <div>Ціна: {formatMoney(item.unitPrice)}</div>
                    <div>Кількість: {item.quantity} шт.</div>
                  </div>
                </div>
                <div style={{ fontWeight: 'bold', alignSelf: 'center' }}>
                  {formatMoney(item.unitPrice * item.quantity)}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="modal-footer">
          <div className="total">Разом: {formatMoney(order.totalPrice)}</div>
          <button className="primary-btn" onClick={onClose}>Закрити</button>
        </div>
      </div>
    </div>
  );
};