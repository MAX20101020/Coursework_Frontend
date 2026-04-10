interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
  }
  
  export const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
    if (totalPages <= 1) return null;
  
    return (
      <div className="pagination-container">
        <button 
          className={`qty-btn ${currentPage === 1 ? 'disabled' : ''}`}
          disabled={currentPage === 1} 
          onClick={() => onPageChange(currentPage - 1)}
        >
          «
        </button>
        
        <span className="pagination-info">
          Сторінка {currentPage} з {totalPages}
        </span>
  
        <button 
          className={`qty-btn ${currentPage === totalPages ? 'disabled' : ''}`}
          disabled={currentPage === totalPages} 
          onClick={() => onPageChange(currentPage + 1)}
        >
          »
        </button>
      </div>
    );
  };