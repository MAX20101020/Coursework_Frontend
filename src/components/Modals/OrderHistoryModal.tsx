import type { Order } from "../../types";

interface OrderHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  loading: boolean;
  error: string;
  formatMoney: (v: number) => string;
  onSelectOrder: (id: number) => void;
  onDeleteOrder: (id: number) => void;
}

export const OrderHistoryModal = ({
  isOpen, onClose, orders, loading, error, formatMoney, onSelectOrder, onDeleteOrder
}: OrderHistoryModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="modal" style={{ display: "block" }}>
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-window history-modal">
        <div className="modal-header">
          <h3>Мої замовлення</h3>
        </div>

        <div className="modal-body">
          {loading && <div className="muted">Завантаження...</div>}
          {error && <div className="error">{error}</div>}
          {!loading && !error && orders.length === 0 && (
            <p className="muted">У вас поки немає замовлень</p>
          )}
          
          {!loading && !error && orders.length > 0 && (
            <div className="orders-list">
              {orders.map((o) => (
                <div className="order-card" key={o.id}>
                  <div className="order-top">
                    <div className="order-info">
                      <div className="order-id">Замовлення #{o.id}</div>
                      <div className="order-date">{new Date(o.createdAt).toLocaleString()}</div>
                    </div>
                    <div className={`badge ${o.isDelivered ? "done" : "pending"}`}>
                      {o.isDelivered ? "Доставлено" : "В обробці"}
                    </div>
                  </div>

                  <div className="order-bottom" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="order-sum">Сума: <strong>{formatMoney(o.totalPrice)}</strong></div>
                    <div className="order-actions">
                      <button className="details-btn" onClick={() => onSelectOrder(o.id)}>
                        Детальніше
                      </button>
                      <button className="delete-order-inline-btn" onClick={() => onDeleteOrder(o.id)}>
                        Видалити
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="modal-footer">
          <button className="link-btn" onClick={onClose}>Закрити</button>
        </div>
      </div>
    </div>
  );
};