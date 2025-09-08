import arrowLeft from '@/shared/assets/arrow-left.svg';
import arrowRight from '@/shared/assets/arrow-right.svg';
import styles from './pagination.module.css';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  if (totalPages <= 1) return null;

  const getPages = () => {
    const pages: (number | string)[] = [];

    pages.push(1);
    if (totalPages > 1) pages.push(2);

    if (currentPage > 5) {
      pages.push('...');
    }

    for (
      let i = Math.max(3, currentPage - 2);
      i <= Math.min(totalPages - 2, currentPage + 2);
      i++
    ) {
      pages.push(i);
    }

    if (currentPage < totalPages - 4) {
      pages.push('...');
    }

    if (totalPages > 3) pages.push(totalPages - 1);
    if (totalPages > 2) pages.push(totalPages);

    return pages;
  };

  const pages = getPages();

  return (
    <div className={styles.pagination}>
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={styles.arrow}
      >
        <img src={arrowLeft} alt="Назад" />
      </button>

      {pages.map((page, idx) =>
        page === '...' ? (
          <span key={`dots-${idx}`} className={styles.dots}>
            ...
          </span>
        ) : (
          <button
            key={page}
            className={`${styles.pageBtn} ${
              page === currentPage ? styles.active : ''
            }`}
            onClick={() => onPageChange(page as number)}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={styles.arrow}
      >
        <img src={arrowRight} alt="Вперед" />
      </button>
    </div>
  );
};

export default Pagination;
