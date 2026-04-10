interface AdminActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  view: string;
  loading: boolean;
  error: string;
  customers: any[];
  allOrders: any[];
  forms: any;
  setForms: any;
  onConfirm: () => void;
  formatMoney: (v: number) => string;
}

export const AdminActionModal = ({ isOpen, onClose, view, loading, error, customers, allOrders, forms, setForms, onConfirm, formatMoney }: AdminActionModalProps) => {
  if (!isOpen) return null;

  const titles: Record<string, string> = {
    customers: "Список клієнтів",
    orders: "Усі замовлення",
    createProduct: "Створити новий товар",
    updName: "Змінити назву товару",
    updQty: "Змінити кількість на складі",
    updAvail: "Налаштувати видимість",
    updPrice: "Оновити ціну",
    updInfo: "Змінити інформацію",
    delProduct: "Видалити товар",
    deliverOrder: "Відмітити доставку",
  };

  return (
    <>
      <div className="modal-backdrop" onClick={onClose} />
      <div id="adminModal" className="modal" style={{ display: "flex" }}>
        <div className="modal-head">
          <div className="modal-title">{titles[view]}</div>
        </div>

        <div id="adminModalBody" className="modal-body">
          {loading && <div className="muted">Завантаження даних...</div>}
          {error && <div className="error">{error}</div>}

          {view === "customers" && !loading && (
            <table className="table">
              <thead><tr><th>ID</th><th>Email</th></tr></thead>
              <tbody>
                {customers.map((c) => (
                  <tr key={c.id ?? c.Id}><td>{c.id ?? c.Id}</td><td>{c.email ?? c.Email}</td></tr>
                ))}
              </tbody>
            </table>
          )}

          {view === "orders" && !loading && (
            <table className="table">
              <thead><tr><th>ID</th><th>Клієнт ID</th><th>Сума</th><th>Доставлено</th></tr></thead>
              <tbody>
                {allOrders.map((o) => (
                  <tr key={o.id ?? o.Id}>
                    <td>{o.id ?? o.Id}</td>
                    <td>{o.customerId ?? o.CustomerId ?? "-"}</td>
                    <td>{formatMoney(Number(o.totalPrice ?? o.TotalPrice ?? 0))}</td>
                    <td>{(o.isDelivered ?? o.IsDelivered) ? "✅" : "❌"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {view === "createProduct" && (
            <div className="form-column" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <input className="search-input" placeholder="Назва товару" value={forms.create.name} onChange={e => setForms.setCreate({...forms.create, name: e.target.value})} />
              <div className="field">
                <label>Тип пристрою</label>
                <select className="search-input" value={forms.create.type} onChange={e => setForms.setCreate({...forms.create, type: e.target.value})}>
                  <option value="phone">Смартфон</option>
                  <option value="tablet">Планшет</option>
                  <option value="laptop">Ноутбук</option>
                  <option value="earphones">Навушники (вкладиші)</option>
                  <option value="headphones">Навушники (повнорозмірні)</option>
                  <option value="mouse">Мишка</option>
                  <option value="keyboard">Клавіатура</option>
                  <option value="TV">Телевізор</option>
                </select>
              </div>
              <div className="form-row">
                <input className="search-input" type="number" placeholder="Кількість" value={forms.create.quantity} onChange={e => setForms.setCreate({...forms.create, quantity: e.target.value})} />
                <input className="search-input" type="number" placeholder="Ціна" value={forms.create.price} onChange={e => setForms.setCreate({...forms.create, price: e.target.value})} />
              </div>
              <div className="field">
                <label>Доступний для продажу</label>
                <select className="search-input" value={String(forms.create.isAvailable)} onChange={e => setForms.setCreate({...forms.create, isAvailable: e.target.value === "true"})}>
                  <option value="true">Так (true)</option>
                  <option value="false">Ні (false)</option>
                </select>
              </div>
              <div className="admin-form-row full-width">
                <label className="admin-label">Опис товару (необов'язково)</label>
                <textarea 
                  className="admin-input-styled admin-textarea-styled"
                  value={forms.create.info}
                  onChange={(e) => setForms.setCreate({...forms.create, info: e.target.value})}
                  placeholder="Введіть основні характеристики, колір, модель..."
                />
              </div>
            </div>
          )}

          {view === "updName" && (
            <div className="form-column" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input className="search-input" type="number" placeholder="ID товару" value={forms.updName.id} onChange={e => setForms.setUpdName({...forms.updName, id: e.target.value})} />
              <input className="search-input" placeholder="Нова назва" value={forms.updName.name} onChange={e => setForms.setUpdName({...forms.updName, name: e.target.value})} />
            </div>
          )}

          {view === "updQty" && (
            <div className="form-column" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input className="search-input" type="number" placeholder="ID товару" value={forms.updQty.id} onChange={e => setForms.setUpdQty({...forms.updQty, id: e.target.value})} />
              <input className="search-input" type="number" placeholder="Нова кількість" value={forms.updQty.quantity} onChange={e => setForms.setUpdQty({...forms.updQty, quantity: e.target.value})} />
            </div>
          )}

          {view === "updPrice" && (
            <div className="form-column" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input className="search-input" type="number" placeholder="ID товару" value={forms.updPrice.id} onChange={e => setForms.setUpdPrice({...forms.updPrice, id: e.target.value})} />
              <input className="search-input" type="number" placeholder="Нова ціна" value={forms.updPrice.price} onChange={e => setForms.setUpdPrice({...forms.updPrice, price: e.target.value})} />
            </div>
          )}

          {view === "updAvail" && (
            <div className="form-column" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input className="search-input" type="number" placeholder="ID товару" value={forms.updAvail.id} onChange={e => setForms.setUpdAvail({...forms.updAvail, id: e.target.value})} />
              <select className="search-input" value={String(forms.updAvail.isAvailable)} onChange={e => setForms.setUpdAvail({...forms.updAvail, isAvailable: e.target.value === "true"})}>
                <option value="true">Доступний (true)</option>
                <option value="false">Прихований (false)</option>
              </select>
            </div>
          )}
          {view === "updInfo" && (
            <div className="form-column" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input className="search-input" type="number" placeholder="ID товару" value={forms.updInfo.id} onChange={e => setForms.setUpdInfo({...forms.updInfo, id: e.target.value})} />
              <textarea 
                placeholder="Новий опис" 
                className="admin-input-styled admin-textarea-styled"
                value={forms.updInfo.info}
                onChange={(e) => setForms.setUpdInfo({...forms.updInfo, info: e.target.value})}
              />
            </div>
          )}

          {view === "delProduct" && (
            <div className="form-column">
              <p style={{ marginBottom: '10px', color: '#dc2626' }}>Увага! Ця дія незворотна.</p>
              <input className="search-input" type="number" placeholder="ID товару для видалення" value={forms.delProduct.id} onChange={e => setForms.setDelProduct({id: e.target.value})} />
            </div>
          )}

          {view === "deliverOrder" && (
            <div className="form-column">
              <input className="search-input" type="number" placeholder="ID замовлення" value={forms.deliverOrder.id} onChange={e => setForms.setDeliverOrder({id: e.target.value})} />
            </div>
          )}
        </div>

        <div className="modal-foot">
          <button className="link-btn" onClick={onClose} style={{marginRight: 'auto'}}>Скасувати</button>
          {view !== "customers" && view !== "orders" && (
            <button className="primary-btn" onClick={onConfirm}>Підтвердити</button>
          )}
        </div>
      </div>
    </>
  );
};