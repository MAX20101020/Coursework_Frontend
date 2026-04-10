interface AdminDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    onAction: (view: string, fetchFn?: () => Promise<void>) => void;
    loadCustomers: () => Promise<void>;
    loadOrders: () => Promise<void>;
  }
  
  export const AdminDrawer = ({ 
    isOpen, 
    onClose, 
    onAction, 
    loadCustomers, 
    loadOrders 
  }: AdminDrawerProps) => {
    if (!isOpen) return null;
  
    return (
      <>
        <div className="drawer-backdrop" onClick={onClose} />
        <aside className="admin-drawer">
          <div className="drawer-head">
            <div className="drawer-title">Панель адміністратора</div>
          </div>
          <div className="drawer-body">
            <button className="drawer-btn" onClick={() => { onAction("menu"); onClose();}}>Товари</button>
            <button className="drawer-btn" onClick={() => onAction("customers", loadCustomers)}>Клієнти</button>
            <button className="drawer-btn" onClick={() => onAction("orders", loadOrders)}>Замовлення</button>
            <div className="drawer-sep"></div>
            <button className="drawer-btn" onClick={() => onAction("createProduct")}>Створити товар</button>
            <button className="drawer-btn" onClick={() => onAction("updName")}>Змінити назву</button>
            <button className="drawer-btn" onClick={() => onAction("updQty")}>Змінити кількість</button>
            <button className="drawer-btn" onClick={() => onAction("updAvail")}>Змінити доступність</button>
            <button className="drawer-btn" onClick={() => onAction("updPrice")}>Змінити ціну</button>
            <button className="drawer-btn" onClick={() => onAction("updInfo")}>Змінити опис товару</button>
            <button className="drawer-btn danger" onClick={() => onAction("delProduct")}>Видалити товар</button>
            <div className="drawer-sep"></div>
            <button className="drawer-btn" onClick={() => onAction("deliverOrder")}>Відмітити доставку</button>
          </div>
        </aside>
      </>
    );
  };