interface SearchBarProps {
    search: string;
    setSearch: (v: string) => void;
    onOpenFilters: () => void;
    isFiltered: boolean;
    onReset: () => void;
  }
  
  export const SearchBar = ({ search, setSearch, onOpenFilters, isFiltered, onReset }: SearchBarProps) => (
    <div className="search-bar">
      <input
        className="search-input"
        type="text"
        placeholder="Пошук по назві..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
  
      <button className="search-clear" title="Фільтри" onClick={onOpenFilters}>
        <img src="/Pictures/filtr.png" style={{ width: '20px', height: '20px' }} alt="filter" />
      </button>
  
      {isFiltered && (
        <button className="link-btn" style={{ color: '#dc2626' }} onClick={onReset}>
          Скинути
        </button>
      )}
    </div>
  );