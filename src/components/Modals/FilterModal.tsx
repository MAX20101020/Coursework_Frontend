interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  filters: {
    types: string[];
    minPrice: string;
    maxPrice: string;
    sortOrder: string;
    availability: string;
  };
  setFilters: React.Dispatch<React.SetStateAction<any>>;
  isAdmin: boolean;
  onApply: () => void;
}
  
  export const FilterModal = ({
    isOpen,
    onClose,
    filters,
    setFilters,
    isAdmin,
    onApply,
  }: FilterModalProps) => {
    if (!isOpen) return null;
  
    const categories = ["phone", "tablet", "laptop", "earphones", "headphones", "mouse", "keyboard", "TV"];
  
    return (
      <div className="modal-container">
        <div className="modal-backdrop" onClick={onClose} />
        <div className="modal-window cart-modal filter-modal">
          <div className="modal-header">
            <h3>Фільтри товарів</h3>
          </div>
          
          <div className="modal-body">
            <div className="field">
              <label>Категорії:</label>
              <div className="filter-grid">
                {categories.map((t) => (
                  <label key={t} className="filter-checkbox-label">
                    <input
                      type="checkbox"
                      checked={filters.types.includes(t)}
                      onChange={(e) => {
                        const next = e.target.checked
                          ? [...filters.types, t]
                          : filters.types.filter((x) => x !== t);
                        setFilters((f: any) => ({ ...f, types: next }));
                      }}
                    />
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </label>
                ))}
              </div>
            </div>
  
            <div className="field">
              <span className="section-label">Ціна (UAH):</span>
              <div className="form-row">
                <input
                  type="number"
                  className="search-input"
                  placeholder="Від"
                  value={filters.minPrice}
                  onChange={(e) => setFilters((f: any) => ({ ...f, minPrice: e.target.value }))}
                />
                <input
                  type="number"
                  className="search-input"
                  placeholder="До"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters((f: any) => ({ ...f, maxPrice: e.target.value }))}
                />
              </div>
            </div>
  
            <div className="field">
              <label>Сортувати за ціною:</label>
              <select
                className="search-input"
                value={filters.sortOrder}
                onChange={(e) => setFilters((f: any) => ({ ...f, sortOrder: e.target.value }))}
              >
                <option value="asc">Від дешевих до дорогих</option>
                <option value="desc">Від дорогих до дешевих</option>
              </select>
            </div>
  
            {isAdmin && (
              <div className="field">
                <label>Відображення (Адмін):</label>
                <select
                  className="search-input"
                  value={filters.availability}
                  onChange={(e) => setFilters((f: any) => ({ ...f, availability: e.target.value }))}
                >
                  <option value="all">Всі товари</option>
                  <option value="available">Тільки доступні</option>
                  <option value="unavailable">Тільки приховані</option>
                </select>
              </div>
            )}
          </div>
  
          <div className="modal-footer">
            <button className="primary-btn" onClick={onApply}>
              Застосувати
            </button>
          </div>
        </div>
      </div>
    );
  };